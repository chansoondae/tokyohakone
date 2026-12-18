import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export interface ImageSize {
  width: number;
  height: number;
}

// public 폴더 이미지(JPG · PNG)의 크기를 읽습니다. 파일이 없으면 undefined.
// 한 페이지에 사진이 많아, 로딩 전에 자리를 잡아 두어야 일차 이동 위치가 어긋나지 않습니다.
export function getImageSize(imagePath?: string): ImageSize | undefined {
  if (!imagePath) return undefined;
  const file = path.join(process.cwd(), "public", imagePath);
  if (!existsSync(file)) return undefined;
  const buf = readFileSync(file);

  if (buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }

  let pos = 2;
  while (pos + 9 < buf.length && buf[pos] === 0xff) {
    const marker = buf[pos + 1];
    const isFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isFrame) return { width: buf.readUInt16BE(pos + 7), height: buf.readUInt16BE(pos + 5) };
    pos += 2 + buf.readUInt16BE(pos + 2);
  }
  throw new Error(`이미지 크기를 읽을 수 없습니다 (JPG · PNG만 지원): ${imagePath}`);
}
