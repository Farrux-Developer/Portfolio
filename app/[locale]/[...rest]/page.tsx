import { notFound } from 'next/navigation';

/** Sends unknown addresses to the 404 page in the visitor's language. */
export default function UnknownPage() {
  notFound();
}
