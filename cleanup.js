import fs from 'fs';
import path from 'path';

const tsFile = 'src/routeTree.gen.ts';
if (fs.existsSync(tsFile)) {
  fs.unlinkSync(tsFile);
  console.log('Removed ' + tsFile);
}
