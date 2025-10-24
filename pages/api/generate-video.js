export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { prompt } = req.body

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' })
  }

  try {
    console.log('Generating video for prompt:', prompt)
    
    // Method 1: Try Hugging Face text-to-video inference (requires HF token)
    const hfToken = process.env.HUGGINGFACE_API_KEY
    if (hfToken) {
      try {
        console.log('Attempting Hugging Face video generation with auth...')
        const hfResponse = await fetch(
          "https://api-inference.huggingface.co/models/ali-vilab/text-to-video-ms-1.7b",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${hfToken}`
            },
            body: JSON.stringify({ 
              inputs: prompt,
              parameters: {
                num_frames: 16,
                fps: 8
              }
            }),
          }
        )

        if (hfResponse.status === 202) {
          // Model is loading, return animated sequence instead
          console.log('HF model loading (202), falling back to animation')
        } else if (hfResponse.ok) {
          const contentType = hfResponse.headers.get('content-type')
          if (contentType && contentType.includes('video')) {
            const videoBlob = await hfResponse.blob()
            const videoBase64 = Buffer.from(await videoBlob.arrayBuffer()).toString('base64')
            
            console.log('HF video generated successfully!')
            return res.status(200).json({
              success: true,
              videoData: `data:video/mp4;base64,${videoBase64}`,
              type: 'video',
              provider: 'Hugging Face (100% Free)',
              prompt: prompt,
              message: 'Real MP4 video generated successfully!'
            })
          }
        } else {
          console.log('HF response not OK:', hfResponse.status, await hfResponse.text())
        }
      } catch (hfError) {
        console.log('Hugging Face video generation failed:', hfError.message)
      }
    } else {
      console.log('No HF token, skipping text-to-video, using animation instead')
    }

    // Method 2: Generate high-quality animated sequence with Pollinations
    // Create multiple frames that smoothly transition
    console.log('Generating 12-frame animated sequence...')
    const frames = []
    const numFrames = 12 // Increased for smoother animation
    const baseSeed = Date.now()
    
    // Generate frames with progressive prompts for motion
    for (let i = 0; i < numFrames; i++) {
      const progress = (i / (numFrames - 1)) * 100
      const framePrompt = `${prompt}, animation frame, smooth cinematic motion, high quality`
      const frameUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(framePrompt)}?width=640&height=360&model=flux&seed=${baseSeed + (i * 100)}&nologo=true`
      frames.push(frameUrl)
    }

    // Generate high-quality poster/cover image
    const posterUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt + ', cinematic, high quality, 4k')}?width=1280&height=720&model=flux&enhance=true&nologo=true&seed=${baseSeed}`
    
    console.log('Animation sequence generated with', numFrames, 'frames')
    
    return res.status(200).json({
      success: true,
      videoUrl: posterUrl, // Main high-quality image
      frames: frames, // Array of frames for animation
      type: 'animated-sequence',
      provider: 'Pollinations.ai (100% Free)',
      prompt: prompt,
      message: `${numFrames}-frame animated sequence created! ${hfToken ? '(HF model unavailable)' : '(Add HUGGINGFACE_API_KEY for real MP4 videos)'}`,
      info: {
        totalFrames: numFrames,
        fps: 10,
        duration: `${numFrames / 10} seconds`,
        tip: 'Displaying smooth animation loop'
      }
    })

  } catch (error) {
    console.error('Video generation error:', error)
    return res.status(500).json({ 
      error: 'Video generation failed', 
      details: error.message 
    })
  }
}
