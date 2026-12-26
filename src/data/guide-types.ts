import type { SourceId } from './sources';
import type { DestinationId } from './destinations';
import type { ServiceId } from './services';

export interface Guide {
  description: string;
  reviewed: string;
  topics: readonly { title: string; text: string; sources: readonly SourceId[] }[];
  preparation: readonly string[];
  questions: readonly { question: string; answer: string }[];
  next: string;
  relatedServices?: readonly ServiceId[];
  relatedDestinations?: readonly DestinationId[];
}
