export type TimelineItemType = 'experience' | 'formation';

export interface TimelineItem {
  period: string;
  title: string;
  place: string;
  description: string;
  periodEn?: string;
  titleEn?: string;
  placeEn?: string;
  descriptionEn?: string;
  type: TimelineItemType;
}
