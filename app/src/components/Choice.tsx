type Props = Readonly<{ options: string[]; value: string; onChange: (value: string) => void }>

/** Segmented control: one option active at a time. */
export default function Choice({ options, value, onChange }: Props) {
  return (
    <div className={options.length > 2 ? 'segmented three' : 'segmented'}>
      {options.map((o) => (
        <button type="button" key={o} className={o === value ? 'on' : undefined} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  )
}
