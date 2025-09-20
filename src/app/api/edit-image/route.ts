import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { readFile, writeFile, access } from 'fs/promises';
import { join, resolve } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { constants } from 'fs';

// Note: This is a placeholder for nano banana model integration
// You'll need to replace this with the actual API endpoint and authentication
const NANO_BANANA_API_URL = process.env.NANO_BANANA_API_URL || 'https://api.nanobanana.com/v1/edit';
const NANO_BANANA_API_KEY = process.env.NANO_BANANA_API_KEY;

export async function POST(request: NextRequest) {
  try {
    const { filename, prompt } = await request.json();

    if (!filename || !prompt) {
      return NextResponse.json(
        { success: false, message: 'Filename and prompt are required' },
        { status: 400 }
      );
    }

    // Read the uploaded image with multiple path strategies
    const uploadsDir = join(process.cwd(), 'public', 'uploads');
    const imagePath = join(uploadsDir, filename);
    const resolvedPath = resolve(imagePath);
    
    console.log('=== EDIT IMAGE FILE READ DEBUG ===');
    console.log('filename:', JSON.stringify(filename));
    console.log('filename type:', typeof filename);
    console.log('filename length:', filename?.length);
    console.log('process.cwd():', process.cwd());
    console.log('uploadsDir:', uploadsDir);
    console.log('imagePath:', imagePath);
    console.log('resolvedPath:', resolvedPath);
    
    try {
      // Step 1: Check if file exists
      console.log('Step 1: Checking file existence...');
      await access(resolvedPath, constants.F_OK);
      console.log('✅ File exists');
      
      // Step 2: Check if file is readable  
      console.log('Step 2: Checking file readability...');
      await access(resolvedPath, constants.R_OK);
      console.log('✅ File is readable');
      
      // Step 3: Try to read the file
      console.log('Step 3: Reading file...');
      const imageBuffer = await readFile(resolvedPath);
      console.log('✅ File read successfully, buffer size:', imageBuffer.length);
      
      // Convert image to base64 for API request
      const imageBase64 = imageBuffer.toString('base64');
      
      // Call nano banana API for image editing
      let editedImageData;
      try {
        editedImageData = await callNanoBananaAPI(imageBase64, prompt);
      } catch (apiError: any) {
        console.error('Nano Banana API error:', apiError);
        return NextResponse.json(
          { 
            success: false, 
            message: 'Failed to process image with AI model: ' + (apiError.message || 'Unknown error'),
            debug: {
              apiError: apiError.message,
              apiErrorCode: apiError.code
            }
          },
          { status: 500 }
        );
      }
      
      if (!editedImageData) {
        return NextResponse.json(
          { success: false, message: 'Failed to process image with nano banana model' },
          { status: 500 }
        );
      }

      // Save the edited image
      const editedFilename = `edited_${uuidv4()}.jpg`;
      const editedImagePath = join(process.cwd(), 'public', 'uploads', editedFilename);
      
      // Convert base64 back to buffer and save
      const editedBuffer = Buffer.from(editedImageData, 'base64');
      await writeFile(editedImagePath, editedBuffer);

      return NextResponse.json({
        success: true,
        message: 'Image edited successfully',
        editedImage: `/uploads/${editedFilename}`,
        prompt: prompt,
      });

    } catch (fileError: any) {
      console.error('File read error:', fileError);
      console.error('Error code:', fileError.code);
      console.error('Error message:', fileError.message);
      
      let errorMessage = 'Could not read uploaded image';
      if (fileError.code === 'ENOENT') {
        errorMessage = 'Uploaded image file not found';
      } else if (fileError.code === 'EACCES') {
        errorMessage = 'Permission denied accessing uploaded image';
      } else if (fileError.code === 'EISDIR') {
        errorMessage = 'Path is a directory, not a file';
      }
      
      return NextResponse.json(
        { 
          success: false, 
          message: errorMessage,
          debug: {
            receivedFilename: filename,
            filenameType: typeof filename,
            filenameLength: filename?.length,
            imagePath,
            resolvedPath,
            errorCode: fileError.code,
            errorMessage: fileError.message
          }
        },
        { status: 404 }
      );
    }

  } catch (error) {
    console.error('Image editing error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to edit image' },
      { status: 500 }
    );
  }
}

async function callNanoBananaAPI(imageBase64: string, prompt: string): Promise<string | null> {
  try {
    // This is a placeholder implementation
    // Replace with actual nano banana API integration
    
    if (!NANO_BANANA_API_KEY) {
      console.warn('NANO_BANANA_API_KEY not set, using mock response');
      
      // Enhanced mock response with simulated processing time
      await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000)); // 2-5 seconds
      
      // In mock mode, return the original image
      // In a real implementation, you could:
      // 1. Apply simple image filters based on prompt keywords
      // 2. Add text overlays indicating the prompt
      // 3. Return different variations for testing
      
      console.log(`Mock AI processing prompt: "${prompt}"`);
      return imageBase64;
    }

    // Real API implementation
    console.log('Calling Nano Banana API...');
    const response = await axios.post(
      NANO_BANANA_API_URL,
      {
        image: imageBase64,
        prompt: prompt,
        model: 'nano-banana-v1',
        // Add other required parameters based on nano banana API documentation
        quality: 'high',
        format: 'jpeg'
      },
      {
        headers: {
          'Authorization': `Bearer ${NANO_BANANA_API_KEY}`,
          'Content-Type': 'application/json',
          'User-Agent': 'NextJS-Image-Editor/1.0'
        },
        timeout: 60000, // 60 second timeout
        maxContentLength: 50 * 1024 * 1024, // 50MB max response
      }
    );

    if (response.data && response.data.edited_image) {
      console.log('AI processing completed successfully');
      return response.data.edited_image;
    }

    if (response.data && response.data.error) {
      throw new Error(`AI API Error: ${response.data.error}`);
    }

    throw new Error('Invalid response format from AI API');
    
  } catch (error) {
    console.error('Nano banana API error:', error);
    
    if (axios.isAxiosError(error)) {
      if (error.code === 'ECONNABORTED') {
        throw new Error('AI processing timed out. Please try with a smaller image or simpler prompt.');
      }
      if (error.response?.status === 429) {
        throw new Error('AI service is currently busy. Please try again in a moment.');
      }
      if (error.response?.status === 402) {
        throw new Error('AI service quota exceeded. Please check your API plan.');
      }
      if (error.response?.status >= 500) {
        throw new Error('AI service is temporarily unavailable. Please try again later.');
      }
    }
    
    // For development purposes or network errors, return original image
    if (!NANO_BANANA_API_KEY || error.code === 'EPROTO' || error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND') {
      console.log('Falling back to mock response due to network/SSL error or missing API key');
      return imageBase64;
    }
    
    // For real API errors, don't return original image
    throw error;
  }
}
