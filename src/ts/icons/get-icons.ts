import type { IconifyIcon, IconifyJSON } from '@iconify/types';

function getAliasIcon(collection: IconifyJSON, name: string): IconifyIcon {
    if (!collection.aliases) {
        throw new Error(`Icon ${name} not found in collection (no aliases in collection)`);
    }

    const alias = collection.aliases[name];

    if (!alias) {
        throw new Error(`Icon ${name} not found in collection`);
    }

    const parentIcon = collection.icons[alias.parent];

    if (!parentIcon) {
        throw new Error(`Parent icon ${alias.parent} for alias ${name} not found in collection`);
    }

    return { ...parentIcon, ...alias } as IconifyIcon;
}

export function getIcon(collection: IconifyJSON, name: string): IconifyIcon {
    const icon = collection.icons[name] || getAliasIcon(collection, name);

    const result: IconifyIcon = {
        body: icon.body,
        width: icon.width || collection.width,
        height: icon.height || collection.height,
    };

    const properties = ['left', 'top', 'rotate', 'hFlip', 'vFlip'] as const;

    const iconRecord = icon as unknown as Record<string, unknown>;
    const resultRecord = result as unknown as Record<string, unknown>;

    for (const prop of properties) {
        if (!(prop in iconRecord)) continue;
        const val = iconRecord[prop];
        if (val === undefined) continue;
        resultRecord[prop] = val;
    }

    return result;
}
