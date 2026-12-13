import sharp from 'sharp';
import fs from 'fs';

const inputAvatar = 'public/images/avatar.png';
const inputSticker = 'public/images/sticker.png';

await sharp(inputAvatar)
  .resize(1024, 1024, { fit: 'cover', position: 'center' })
  .webp({ quality: 85 })
  .toFile('public/images/avatar.webp');

await sharp(inputAvatar)
  .resize(512, 512, { fit: 'cover', position: 'center' })
  .webp({ quality: 85 })
  .toFile('public/images/avatar-redes.webp');

await sharp(inputSticker)
  .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .webp({ quality: 85 })
  .toFile('public/images/sticker.webp');

console.log('Imagens convertidas com sucesso!');