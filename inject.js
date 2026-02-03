// Chặn XHR và Fetch để trích xuất URLs từ Google
(function () {
    'use strict';

    const XHR = XMLHttpRequest.prototype;
    const originalOpen = XHR.open;
    const originalSend = XHR.send;

    XHR.open = function (method, url) {
        this._url = url;
        return originalOpen.apply(this, arguments);
    };

    XHR.send = function () {
        if (this._url && (this._url.includes('batchexecute') || this._url.includes('/search'))) {
            this.addEventListener('load', function () {
                try {
                    const responseText = this.responseText;
                    if (responseText && responseText.length > 0) {
                        window.postMessage({
                            type: 'INTERCEPTED_GOOGLE_DATA',
                            data: responseText,
                            url: this._url,
                            method: 'XHR'
                        }, '*');
                    }
                } catch (error) {}
            });
        }
        return originalSend.apply(this, arguments);
    };

    const originalFetch = window.fetch;

    window.fetch = function (...args) {
        const url = args[0];
        const urlString = typeof url === 'string' ? url : (url ? url.url : '');

        if (urlString && (urlString.includes('batchexecute') || urlString.includes('/search') || 
            urlString.includes('?m=') || urlString.includes('/_/visualfrontend/'))) {
            
            return originalFetch.apply(this, args).then(response => {
                const clonedResponse = response.clone();
                clonedResponse.text().then(responseText => {
                    try {
                        if (responseText && responseText.length > 0) {
                            window.postMessage({
                                type: 'INTERCEPTED_GOOGLE_DATA',
                                data: responseText,
                                url: urlString,
                                method: 'FETCH'
                            }, '*');
                        }
                    } catch (error) {}
                }).catch(() => {});
                return response;
            });
        }

        return originalFetch.apply(this, args);
    };
})();
