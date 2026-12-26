Drop your portfolio image and video files in this folder (for example: my-poster.jpg or my-edit.mp4).

Then add an entry for each file inside:
  src/data/projects.ts

Example:
  {
    id: 'my-first-edit',
    title: 'My First Edit',
    category: 'video-editing',
    mediaType: 'video',
    src: '/projects/my-edit.mp4',
    poster: '/projects/my-edit-cover.jpg',
    description: 'Short description of the edit.',
    tools: ['CapCut'],
    date: '2026',
  }

Once added, the My Work gallery, category filters, and lightbox viewer will automatically display them.
