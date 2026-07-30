import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const fileName = params.id;
    // Safely resolve path to the brain directory
    const brainDir = "C:\\Users\\LENOVO\\.gemini\\antigravity\\brain\\1ec24d42-dae1-4e56-8f51-151bc283de82\\.user_uploaded";
    const filePath = path.join(brainDir, fileName);

    if (fs.existsSync(filePath)) {
      const fileBuffer = fs.readFileSync(filePath);
      return new NextResponse(fileBuffer, {
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    } else {
      return new NextResponse('Not found', { status: 404 });
    }
  } catch (error) {
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
