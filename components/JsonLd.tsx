interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renderizza uno script JSON-LD strutturato per motori di ricerca e assistenti AI.
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
