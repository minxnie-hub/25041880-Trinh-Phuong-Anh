export type ParagraphBlock = {
  type: "paragraph";
  text: string;
  style: string;
  isList: boolean;
  level: number | null;
  alignment: string | null;
};

export type ImageBlock = {
  type: "image";
  src: string;
  width: number | null;
  height: number | null;
  alt: string;
};

export type TableBlock = {
  type: "table";
  rows: string[][];
};

export type ContentBlock = ParagraphBlock | ImageBlock | TableBlock;

export type Assignment = {
  slug: string;
  number: number;
  title: string;
  sourceFile: string | null;
  blocks: ContentBlock[];
  imageCount: number;
  available: boolean;
  notice?: string;
  coverImage?: string;
};

export type Profile = {
  name: string;
  studentId: string;
  className: string;
  faculty: string;
  introduction: string;
  interests: string[];
  goals: string[];
  future: string;
  quote: string;
  quoteMeaning: string;
  email: string;
  phone: string;
  address: string;
  school: string;
  palette: string[];
};
