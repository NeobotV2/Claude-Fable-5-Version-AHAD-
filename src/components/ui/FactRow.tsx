interface FactRowProps {
  items: readonly { value: string; label: string; sub?: string }[];
}

/** Eckdaten in einer Zeile auf Navy: Wert in Space Grotesk, darunter, was er bedeutet und womit er belegt ist. */
export default function FactRow({ items }: FactRowProps) {
  return (
    <ul className="container-page grid grid-cols-2 gap-x-6 gap-y-8 py-9 lg:grid-cols-4 lg:gap-x-10">
      {items.map((item) => (
        <li key={item.label}>
          <span className="block font-accent text-4xl font-semibold leading-none tracking-tight text-white lg:text-figure">
            {item.value}
          </span>
          <span className="mt-3 block text-body-sm font-semibold text-white">{item.label}</span>
          {item.sub && <span className="mt-0.5 block text-caption leading-relaxed text-ondark/85">{item.sub}</span>}
        </li>
      ))}
    </ul>
  );
}
