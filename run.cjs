import('./dist/main.js').catch((error) => {
  console.error('Failed to start NestJS:', error);
  process.exit(1);
});
