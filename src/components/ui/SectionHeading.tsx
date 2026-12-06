import { motion } from 'framer-motion';

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  /** Shell-style path shown next to the eyebrow, e.g. "~/about". */
  path?: string;
  id?: string;
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  path,
  id,
}: SectionHeadingProps) {
  return (
    <motion.div
      className="section-heading"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <p className="eyebrow">
        <span />
        {number} / {eyebrow}
        {path && <code className="eyebrow-path">{path}</code>}
      </p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-copy">{description}</p>}
    </motion.div>
  );
}
