export type FileNode = {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
};

export const sampleFileSystem: FileNode[] = [
  {
    name: 'src',
    type: 'folder',
    children: [
      {
        name: 'components',
        type: 'folder',
        children: [
          { name: 'Button.tsx', type: 'file' },
          { name: 'Header.tsx', type: 'file' },
          { name: 'Modal.tsx', type: 'file' },
        ],
      },
      {
        name: 'hooks',
        type: 'folder',
        children: [
          { name: 'useAuth.ts', type: 'file' },
          { name: 'useFetch.ts', type: 'file' },
        ],
      },
      { name: 'utils.ts', type: 'file' },
      { name: 'index.ts', type: 'file' },
    ],
  },
  {
    name: 'public',
    type: 'folder',
    children: [
      { name: 'favicon.ico', type: 'file' },
      { name: 'vercel.svg', type: 'file' },
      { name: 'next.svg', type: 'file' },
    ],
  },
  { name: 'package.json', type: 'file' },
  { name: 'README.md', type: 'file' },
  { name: 'tsconfig.json', type: 'file' },
];
