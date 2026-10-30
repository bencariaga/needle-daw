export const SELECTION_TIME_FORMATS = [
    'seconds',
    'seconds + milliseconds',
    'hh:mm:ss',
    'dd:hh:mm:ss',
    'hh:mm:ss + hundredths',
    'hh:mm:ss + milliseconds',
    'hh:mm:ss + samples',
    'samples',
    'hh:mm:ss + film frames (24 fps)',
    'film frames (24 fps)',
    'hh:mm:ss + NTSC drop frames',
    'hh:mm:ss + NTSC non-drop frames',
    'NTSC frames (29.97 fps)',
    'NTSC frames (30 fps)',
    'hh:mm:ss + PAL frames (25 fps)',
    'PAL frames (25 fps)',
    'hh:mm:ss + CDDA frames (75 fps)',
    'CDDA frames (75 fps)',
    'bar:beat',
    'bar:beat:tick',
] as const;

export type SelectionTimeFormat = (typeof SELECTION_TIME_FORMATS)[number];

const NTSC_FRAME_RATE = 30_000 / 1001;

export function isSelectionTimeFormat(value: unknown): value is SelectionTimeFormat {
    return typeof value === 'string' && SELECTION_TIME_FORMATS.includes(value as SelectionTimeFormat);
}

function pad(value: number, width = 2): string {
    return Math.floor(value).toString().padStart(width, '0');
}

function formatGroupedInteger(value: number, minimumDigits = 1): string {
    const digits = Math.max(0, Math.floor(value)).toString().padStart(minimumDigits, '0');
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function splitClock(totalSeconds: number): [string, string, string] {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [pad(hours), pad(minutes), pad(seconds)];
}

function splitTimecode(frameCount: number, framesPerSecond: number, dropNtscFrames = false): [string, string, string, string] {
    let timecodeFrameCount = frameCount;

    if (dropNtscFrames) {
        const framesPerTenMinutes = 17_982;
        const framesPerMinute = 1_798;
        const tenMinuteBlocks = Math.floor(frameCount / framesPerTenMinutes);
        const remainingFrames = frameCount % framesPerTenMinutes;
        const droppedLabels = 18 * tenMinuteBlocks + 2 * Math.floor(Math.max(0, remainingFrames - 2) / framesPerMinute);
        timecodeFrameCount += droppedLabels;
    }

    const frames = timecodeFrameCount % framesPerSecond;
    const totalSeconds = Math.floor(timecodeFrameCount / framesPerSecond);
    const [hours, minutes, seconds] = splitClock(totalSeconds);
    return [hours, minutes, seconds, pad(frames)];
}

function frameCountAt(time: number, framesPerSecond: number): number {
    return Math.floor(time * framesPerSecond + 1e-9);
}

function frameTimeCells(frameCount: number, framesPerSecond: number): [string, string][] {
    const [hours, minutes, seconds, frames] = splitTimecode(frameCount, framesPerSecond);
    return [
        [hours, 'h'],
        [minutes, 'm'],
        [seconds, 's'],
        [`+ ${frames}`, 'frames'],
    ];
}

function ntscDropFrameCells(frameCount: number): [string, string][] {
    const [hours, minutes, seconds, frames] = splitTimecode(frameCount, 30, true);
    return [
        [hours, 'h'],
        [minutes, 'm'],
        [seconds, 's'],
        [`+ ${frames}`, 'frames'],
    ];
}

export function formatTimeToCells(
    inputTime: number,
    format: SelectionTimeFormat,
    sampleRate = 44_100,
    bpm = 120,
    timeSignatureNumerator = 4,
    timeSignatureDenominator = 4,
): [string, string][] {
    const time = Number.isFinite(inputTime) ? Math.max(0, inputTime) : 0;
    const wholeSeconds = Math.floor(time);
    const hour = Math.floor(wholeSeconds / 3600);
    const minute = Math.floor((wholeSeconds % 3600) / 60);
    const second = wholeSeconds % 60;

    switch (format) {
        case 'seconds':
            return [[formatGroupedInteger(wholeSeconds, 6), 'seconds']];

        case 'seconds + milliseconds': {
            const totalMilliseconds = Math.round(time * 1000);
            const seconds = Math.floor(totalMilliseconds / 1000);
            const milliseconds = totalMilliseconds % 1000;
            return [[`${formatGroupedInteger(seconds, 6)}.${pad(milliseconds, 3)}`, 'seconds']];
        }

        case 'hh:mm:ss':
            return [
                [pad(hour), 'h'],
                [pad(minute), 'm'],
                [pad(second), 's'],
            ];

        case 'dd:hh:mm:ss':
            return [
                [pad(Math.floor(wholeSeconds / 86_400)), 'days'],
                [pad(Math.floor((wholeSeconds % 86_400) / 3600)), 'h'],
                [pad(minute), 'm'],
                [pad(second), 's'],
            ];

        case 'hh:mm:ss + hundredths': {
            const totalHundredths = Math.round(time * 100);
            const roundedSeconds = Math.floor(totalHundredths / 100);
            const [hours, minutes, seconds] = splitClock(roundedSeconds);
            return [
                [hours, 'h'],
                [minutes, 'm'],
                [`${seconds}.${pad(totalHundredths % 100)}`, 's'],
            ];
        }

        case 'hh:mm:ss + milliseconds': {
            const totalMilliseconds = Math.round(time * 1000);
            const roundedSeconds = Math.floor(totalMilliseconds / 1000);
            const [hours, minutes, seconds] = splitClock(roundedSeconds);
            return [
                [hours, 'h'],
                [minutes, 'm'],
                [`${seconds}.${pad(totalMilliseconds % 1000, 3)}`, 's'],
            ];
        }

        case 'hh:mm:ss + samples': {
            const safeSampleRate = Math.max(1, Math.floor(sampleRate));
            const totalSamples = Math.round(time * safeSampleRate);
            const totalSeconds = Math.floor(totalSamples / safeSampleRate);
            const samples = totalSamples % safeSampleRate;
            const [hours, minutes, seconds] = splitClock(totalSeconds);
            return [
                [hours, 'h'],
                [minutes, 'm'],
                [seconds, 's'],
                [`+ ${pad(samples, String(safeSampleRate - 1).length)}`, 'samples'],
            ];
        }

        case 'samples':
            return [[formatGroupedInteger(Math.round(time * Math.max(1, sampleRate))), 'samples']];

        case 'hh:mm:ss + film frames (24 fps)':
            return frameTimeCells(frameCountAt(time, 24), 24);

        case 'film frames (24 fps)':
            return [[formatGroupedInteger(frameCountAt(time, 24)), 'frames']];

        case 'hh:mm:ss + NTSC drop frames':
            return ntscDropFrameCells(frameCountAt(time, NTSC_FRAME_RATE));

        case 'hh:mm:ss + NTSC non-drop frames':
            return frameTimeCells(frameCountAt(time, NTSC_FRAME_RATE), 30);

        case 'NTSC frames (29.97 fps)':
            return [[formatGroupedInteger(frameCountAt(time, NTSC_FRAME_RATE)), 'frames']];

        case 'NTSC frames (30 fps)':
            return [[formatGroupedInteger(frameCountAt(time, 30)), 'frames']];

        case 'hh:mm:ss + PAL frames (25 fps)':
            return frameTimeCells(frameCountAt(time, 25), 25);

        case 'PAL frames (25 fps)':
            return [[formatGroupedInteger(frameCountAt(time, 25)), 'frames']];

        case 'hh:mm:ss + CDDA frames (75 fps)':
            return frameTimeCells(frameCountAt(time, 75), 75);

        case 'CDDA frames (75 fps)':
            return [[formatGroupedInteger(frameCountAt(time, 75)), 'frames']];

        case 'bar:beat':
        case 'bar:beat:tick': {
            const beatsPerBar = Math.max(1, timeSignatureNumerator);
            const beatUnit = Math.max(1, timeSignatureDenominator);
            const beats = time * (Math.max(1, bpm) / 60) * (4 / beatUnit);
            const bar = Math.floor(beats / beatsPerBar) + 1;
            const beatInBar = (beats % beatsPerBar) + 1;
            const beat = Math.floor(beatInBar);
            const cells: [string, string][] = [
                [bar.toString(), 'bar'],
                [pad(beat), 'beat'],
            ];

            if (format === 'bar:beat:tick') cells.push([pad(Math.floor((beatInBar % 1) * 480)), 'tick']);
            return cells;
        }
    }
}
