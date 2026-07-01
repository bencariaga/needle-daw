export function formatTime(seconds: number): string {
    const pad = (num: number) => Math.floor(num).toString().padStart(2, '0');
    return `${pad(seconds / 60)}:${pad(seconds % 60)}.${pad((seconds % 1) * 100)}`;
}
