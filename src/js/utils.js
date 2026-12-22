export const waitForElement = (selector, parent = document) => new Promise((resolve) => {
    const el = parent.querySelector(selector);
    if (el) {
        resolve(el);
    }

    const observer = new MutationObserver(() => {
        const el = parent.querySelector(selector);
        if (!el) {
            return;
        }

        resolve(el);
        observer.disconnect();
    });

    observer.observe(document.body, {
        subtree: true,
        childList: true,
    });
});

export const tryPromise = cb => {
    if (typeof cb !== 'function') return Promise.resolve();
    if ('try' in Promise) {
        return Promise.try(cb);
    }
    return Promise.resolve().then(cb);
};

export const getFiber = el => {
    if (!el) return null;
    const key = Object.keys(el).find(k => k.startsWith('__reactFiber'));
    return key ? el[key] : null;
};

export const createContainerTracker =(selector, { onCleanup, onSetup, onUpdate } = {}) => {
    let container = null;

    const rebind = async () => {
        const nextContainer = document.querySelector(selector);

        if (nextContainer === container) {
            return;
        }

        container = nextContainer;

        if (!container) {
            await tryPromise(onCleanup);
            return;
        }

        await tryPromise(onSetup);
        await tryPromise(onUpdate);
    };

    return {
        rebind,
        getContainer: () => container,
        setContainer: (newContainer) => { container = newContainer; },
    };
};

export const CssClassNames = {
    HtmlRoot: '.sLdtmSh8EWA-',
    WebkitRoot: '.XE0-5ReyAJc-',
    MainBody: '.HlxcAb-IEBU-',
    RightPanel: '.OnJ8dHEJeWk-',
    Library: {
        Body: '.uht8-6ZJUF0-',
        Container: '.jsz9DAW75D8-',
        Divider: '.O6-bj2KvXcU-',
        Games: {
            Container: '.lg6-cwV02aQ-',
            Game: '.-RwMs73Mz64-',
            Separator: '.SJL91Yc0gOo-',
            Name: '._6ro9yCwxPkY-',
        }
    },
    UserPanel: {
        Container: '.lTKivHuJlDM-',
        Button: '._3pKfin8hHyw-',
        FriendButton: '.h6ztqgqtW-M-',
        FamilyButton: '.alU3I0pZ40g-',
    },
    DownloadBar: '.DzHIT5Uwdts-',
    Overlay: {
        Clock: '.E7SNe9vaRLw-',
        Sidebar: '.ObVX0lPurkw-',
        ActiveButton: '.KbOXXb3oaVo-',
        PinnedButton: '.NqV-KkxW8Ao-.TgE3m4gogBk-',
    },
};
