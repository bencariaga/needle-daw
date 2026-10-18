import { DropdownButton } from '@/components/atoms/dropdown';
import { AudioControlsToolbarInput } from '@/components/atoms/input';
import { NON_DIGIT_REGEX, WHITESPACE_REGEX } from '@/ts/regexes';

type InputToolbarTuple = ['input', string, string, number, number, number, boolean, string];
type TimeSignatureToolbarTuple = ['time-signature', string, string];
type ToolbarItemTuple = InputToolbarTuple | TimeSignatureToolbarTuple;

type ControlLabelEnum = 'Pitch' | 'Formant' | 'Musical Scale';
type ControlTypeEnum = 'pitch' | 'formant' | 'musical-scale';
type ControlTuple = [ControlLabelEnum, string, string, ControlTypeEnum];

const toolbarItems: ToolbarItemTuple[] = [
    ['input', 'tempo', 'BPM', 120, 60, 240, false, 'w-13'],
    ['time-signature', 'Time Signature', 'time-signature-numerator'],
    ['input', 'cents', 'Cents', 0, 0, 100, false, 'w-10'],
    ['input', 'playback-speed', 'Speed', 1.0, 0.0, 4.0, true, 'w-16'],
];

const controls: ControlTuple[] = [
    ['Pitch', '0', 'w-20', 'pitch'],
    ['Formant', '0', 'w-20', 'formant'],
    ['Musical Scale', 'C', 'w-32', 'musical-scale'],
];

export default function AudioControlsToolbar() {
    const cleanValue = (val: string) => val.replace(WHITESPACE_REGEX, '').replace(NON_DIGIT_REGEX, '');

    return (
        <div className="audio-controls-toolbar">
            <div className="audio-control-row-wide">
                {toolbarItems.map((item, key) => {
                    if (item[0] === 'input') {
                        const [, name, label, defaultValue, min, max, isDecimal, widthClass] = item;
                        return <AudioControlsToolbarInput key={key} name={name} label={label} inputLabel={label} defaultValue={defaultValue} min={min} max={max} isDecimal={isDecimal} widthClass={widthClass} />;
                    }

                    const [, label, inputName] = item;
                    return (
                        <div key={label} className="audio-control-col">
                            <span className="audio-control-label">{label}</span>

                            <div className="audio-control-row">
                                <AudioControlsToolbarInput name={inputName} label="" inputLabel="Time signature numerator" defaultValue={4} min={1} max={20} widthClass="w-10" />

                                <span className="numeric-divider mb-1 self-end">/</span>

                                <div className="align-self-end">
                                    <DropdownButton value="4" widthClass="w-16" type="time-signature" />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="audio-control-row-right">
                {controls.map(([label, value, widthClass, type]) => {
                    const sanitizedVal = typeof value === 'string' && /^\d+$/.test(value) ? cleanValue(value) : value;

                    return (
                        <div key={type} className="audio-control-col">
                            <span className="audio-control-label">{label}</span>
                            <DropdownButton value={sanitizedVal} widthClass={widthClass} type={type} />
                        </div>
                    );
                })}
            </div>

            <div className="audio-control-col-left-margin">
                <div className="snap-container">
                    <input type="checkbox" id="snap" name="snap" className="snap-checkbox" />

                    <label htmlFor="snap" className="snap-label">
                        Snap
                    </label>
                </div>

                <DropdownButton value="1/8" widthClass="w-44" type="snapping" />
            </div>
        </div>
    );
}
