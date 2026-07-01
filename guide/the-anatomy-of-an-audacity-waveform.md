# The Anatomy of an [Audacity](https://github.com/audacity/audacity) Waveform

## Introduction

Hey, when you record a new track or you open an existing project within Audacity, it presents you with these tracks that are filled with these blue waveforms or some color of waveform. In this video, I want to talk to you a little bit about the anatomy of a waveform and what that stuff is that you're looking at and why it's important. So, let's get started.

Hey friends, Mike Adams here with the Audacity Bootcamp. So let's talk about the anatomy of a waveform. Let's talk about what we're looking at when we're looking at these blue waveforms and how they got there and what they're representing and how we can manipulate them to make them work for us. I have a screen open up here on my Audacity, which if you've been watching the last few videos, it's that same audio track that I've been using and reusing and reusing and reusing and reusing, so you're probably tired of it, ready to move on to something else. I probably am too. I should probably record a different track to use in future videos.

But this is a good illustration of what I'm looking at when I'm looking at a waveform. You'll see that as we look at this waveform from left to right, and again it's only a 12 second blurb, but as we look at the waveform, we can see that there's dark blue areas to the waveform and there's light blue areas.

---

## The Anatomy of a Waveform

The dark blue areas are the instantaneous peaks and volume of the waveform as I'm speaking or as the audio is happening. The light blue color is the RMS, which means root mean square, which just means the average audio of the track in that moment. And so, we've got peaks that can go up, you know, if there's like a loud bang or something falls or there's a loud crashing sound in the background, whatever, you're going to see it represented in those high peaks and those high peaks are going to distort if they get too high. And so, that's what we want to avoid when we're recording or when we're editing audio. We don't want anything getting so high that it goes into the red area and it distorts.

But the dark blue again is the instantaneous samples at any given moment within the waveform, and the light blue is the average audio. You think of the average audio as more of what your ear hears. This is more like, you know, what's coming at me. I mean, I hear the louder samples, you know, as they happen. I do hear those, but for the most part, you know, they're so quick, they're in and out, and the average audio is kind of represented in the light blue or the RMS of the audio track.

So, when we look at a waveform in this view, we see that the peaks, both above zero and below zero, are representative of higher volumes in the track. Whereas the line right through the middle of the waveform is the quiet spot or the zero point in this linear scale. I talked about linear and dB scale in a previous video, so you can refer back to that if you need more information.

---

## Alternative Views: Spectrogram and Multi-View

But we can also go into a scarier view of our waveform here. If we come up here to this drop-down arrow, this of course is where we can rename our track, and it comes up defaulted in waveform view, which is the view that we're looking at right now. I can also go to spectrogram view, and this will kind of blow your mind. Spectrogram view looks at the frequencies within the waveform and color codes them accordingly.

Now, spectrogram view is probably something you're not going to use as a podcaster. There's needs for this within, you know, music production, but as a podcaster, there's no way I'm going to edit in spectrogram view, but I wanted to show it to you and let you know that it's there. The scale on the left side defaults from 0k to 8k. The k means thousands; it's thousands of hertz. And so, this is just another way of looking at the waveform based on, not level of volume, but on frequency. That's the spectrogram view. This is a little scary to me. I don't mess with a waveform in here. I just don't do it. So, I'm going to go back to my waveform view where I'm comfortable and where things make more sense to me.

But you can also go to multi-view, and multi-view gives you both. So, in the top window, I have my normal waveform view in dB scale, and in the bottom window, I have the spectrogram view of that same waveform, only in the spectrogram view. So, let's go back to just the waveform view, and in order to get there, we need to turn off spectrogram, and that will take us right back into our waveform view.

---

## Digital Representation vs. Analog Signal

Now, when we talk about waveforms within Audacity, we need to keep in mind something very important. Audacity can't do anything with analog signal. By analog, I simply mean like my voice projecting toward a microphone. That area between my voice and the microphone, depending on the type of microphone, is analog. It's an analog signal. It's noise in the air. When you're having a conversation with someone, that's an analog signal that you're hearing. Your voice is an analog signal. Well, you know, music is the same way. If I put on, I've got a tape back here. If I put on my tape and I'm turning it on and the sound is coming out of the speakers, it's an analog sound.

Audacity can't do anything with analog. In order for Audacity to do anything with what it's hearing, it has to digitize it or it has to convert it into a digital format. And so, when you're talking in your microphone, for example, if you have a USB mic like I have and like I use sometimes, it's plugged right into my laptop via a USB adapter to my Thunderbolt adapter on my Mac. Well, the microphone itself is converting the analog signal that's leaving my mouth, hitting the microphone. The microphone converts that analog signal to a digital signal and sends it into my computer where Audacity grabs it and says, "Oh, I know what to do with this," and it samples it at a certain rate. In other words, it's reproducing the analog waveform in a digital format as I'm speaking or as I'm pumping music into my computer.

And so, that's what this waveform is. It's a digital representation of the analog voice or the analog signal that's being received by the microphone that I'm speaking into at any given moment. Right now, I'm speaking into this lapel mic which is plugged into my iPhone 11, which is how I do these videos. This microphone is actually converting this voice of mine into a digital signal, putting it over the top of the video in my iPhone 11. When I edit this video for YouTube, what I'm going to do is pull out that audio from the video. I'm going to bring that audio into Audacity here where I'm going to edit it and make it sound better, and then I'm going to put it back into the video.

Again, it's a digital process, and this waveform is a digital representation that's sampled at so many bits per second, and each bit sampling point, each sample point within this digital waveform is assigned a numerical value. It's assigned a number, and Audacity knows what to do with that number, and so it rebuilds it, and it duplicates the analog signal into a digital form so that it can do something with it.

---

## Sampling Rates and Bit Depth

So, if you look on the track, to the left side of the track, you'll see that we have a sample rate there, in this case, of 44,100 Hz. That means that this waveform that was spoken into Audacity in this particular project that I did was sampled 44,100 times per second. That's how many samples were in that waveform in order to reproduce the original sound. That's a lot of sampling. And each sample point has additional bits associated with it—in this case, 32-bit. A 32-bit sample means that each one of those 44,100 sampling points contains 32 different numbers within it in order to reproduce this waveform into something accurate.

I mentioned before that I'm going to talk about sampling rates in another video. I'm not going to get into that right now. But you'll also see that at the bottom of your screen, you also have the project sample rate. And if I go down here and I click this down arrow, you'll see that I can change it. I can change the sample rate of this waveform. And that's what I want to talk to you about in a future video as we talk about just that subject. It's too big to put in this one because this would get really long. But this is where I can change that.

44,100 is the default that Audacity comes with. You can change that in your preferences if that's what you want to do. 44,100 Hz is the standard for music CDs. When you take a music CD and you put it into your CD player—if we still have those, we do so much streaming now, someday soon probably that's going to become antiquated technology—but that's the CD standard, or the sample rate standard for a music CD is 44,100 Hz in a WAV format. For video sampling, like movies and shows that you watch on the old television tube, the sampling rate standard there is 48,000 Hz, or 48,000 samples per second, in order to reproduce clearly the audio that's being spoken.

---

## Customizing Track Colors

So, for this video, for now, that's just an overview of what the waveform is. We've got the dark areas that are instantaneous peaks within the audio. We've got the lighter areas, in this case represented by light blue, that are the RMS or the average audio, which is really kind of what your ear hears overall. And that's really the anatomy or the makeup of an audio waveform.

Now, one more thing I want to show you before I let you go. If you come up here to the drop-down, I can change the color of these waveforms. If I have multiple waveforms open and I want to separate them out not only by the label that I put on the track, but also by color, I can do that here. And you can see that I have four options for different colors. And they're all labeled instrument 1, 2, 3, and 4 because, again, Audacity primarily was created originally for music. It was actually before podcasting really got popular.

So I can change the colors here. If I go to Instrument 2, it will change my waveform to a red. And I can see again the dark red in this case, or I guess the more saturated red color in this case is my RMS, and the dark red is the peaks. Now I can come back up here and I can change it to a different color if I decide I don't like that one. And here we have green. And I think the last selection up here is to simply change it to black. And so, if I have multiple tracks and I want to colorize them, this is a good way to do that as well. Same information in the track, I just made it a different color.

---

## Conclusion

So, I hope you enjoy that. I want to remind you that I do teach Audacity Boot Camp Beginner to Advanced at udemy.com. I'd love to see you over there. Love to have you sign up for that class. And if you like what's going on here, really consider subscribing and ringing that bell and telling others about the Audacity Boot Camp here on YouTube. So, until next time, see ya.

---

### Summary

This content is a detailed explanation of the **anatomy and interpretation of audio waveforms** within the Audacity software, provided by Mike Adams in an educational video format. The discussion centers on understanding waveform display, digital audio fundamentals, and practical aspects of working with audio in Audacity.

---

### Key Insights on Waveforms in Audacity

- **Waveform Basics:**
  - When an audio track is opened or recorded in Audacity, it is represented visually as a waveform.
  - The waveform has **two visual components**:
    - **Dark blue (or dark colored) regions** represent the **instantaneous peaks** (sample values at given moments).
    - **Light blue (or lighter colored) regions** represent the **RMS (Root Mean Square)**, which reflects the average audio level at that moment.
  - The **peak values** correspond to the highest volume points and can cause distortion if they exceed allowable levels (red zone), which should be avoided.
  - The **zero line** in the center of the waveform indicates the quiet or zero sound pressure point.

- **Waveform and Sound Perception:**
  - Peaks represent loud, momentary sounds (e.g., bangs or crashes).
  - RMS values correlate better with what the ear perceives as the overall loudness.

- **Waveform Views in Audacity:**
  - **Waveform View:** Default linear or dB scale visual of amplitude.
  - **Spectrogram View:** Displays frequency content color-coded across the timeline (from 0 kHz to 8 kHz visible by default). Useful for music production but less practical for podcasters.
  - **Multi-view:** Simultaneously shows waveform and spectrogram views.

---

### Digital Audio Fundamentals Explained

- **Analog vs. Digital Signals:**
  - Sound captured by the microphone is **analog** — continuous sound waves in the air.
  - Audacity only works with **digital signals**, so the analog sound must be converted (digitized) by the microphone or sound interface.
  
- **Digitization Process:**
  - A microphone converts the analog voice or instrument sound into a digital waveform.
  - This digital waveform consists of discrete **sample points**, each assigned numerical values.
  
- **Sample Rate and Bit Depth:**
  - The sample rate (e.g., 44,100 Hz) determines how many samples per second are taken to represent the sound.
  - The bit depth (e.g., 32-bit) specifies how many bits of data represent each sampled point, affecting resolution and accuracy.
  
- **Typical Standards:**

| Medium     | Sample Rate ($Hz$) | Description                       |
| ---------- | ------------------ | --------------------------------- |
| Music CDs  | $44,100$           | Standard for CD-quality audio     |
| Video/Film | $48,000$           | Standard for video and film audio |

- Users can change sample rate settings in Audacity preferences or per project.

---

### Practical Audacity Features Highlighted

- **Waveform Colors and Track Identification:**
  - Audacity allows customization of waveform colors to differentiate multiple tracks visually.
  - Available colors include blue, red, green, and black, with consistent meanings in peak vs. RMS visualization for each.

- **Editing Workflow Overview:**
  - Audio may come from various sources, such as a USB mic or a smartphone.
  - After recording, audio can be imported into Audacity for editing and enhancement.
  - Edited audio can be exported back to other media like video projects.

---

### Core Terminology

| Term                       | Definition                                                        |
| -------------------------- | ----------------------------------------------------------------- |
| **Waveform**               | Visual representation of audio amplitude over time                |
| **Peak (Instantaneous)**   | Maximum amplitude at a specific moment (dark color)               |
| **RMS (Root Mean Square)** | Average audio level representing perceived loudness (light color) |
| **Sample Rate**            | Number of digital samples captured per second ($Hz$)              |
| **Bit Depth**              | Number of bits used to represent each sample for precision        |
| **Spectrogram**            | Frequency and amplitude representation over time, color-coded     |

---

### Summary of the Summary

- **Audio waveforms in Audacity display peak and average audio levels as two distinct colors.**  
- **The waveform is a digital reconstruction of an originally analog sound captured and digitized through a microphone.**  
- **Understanding sampling rate and bit depth is key to managing audio quality.**  
- **Audacity supports multiple waveform views, including waveform, spectrogram, and multi-view.**  
- **Color coding waveforms aids in differentiating tracks visually.**  
- **44,100 Hz (CD standard) and 48,000 Hz (video standard) are common sample rates used in digital audio.**  
- **Distortion occurs when peaks exceed allowable levels, represented visually by waveform peaks entering red zones.**  

This foundational understanding empowers users — from podcasters to musicians — to better interpret and manipulate audio tracks within Audacity for improved sound quality and workflow efficiency.

---

## Understanding the Anatomy of a Waveform in Audacity  

### Waveform Basics  

- Audacity displays audio tracks as waveforms, usually in blue shades.  
- Waveforms represent the audio signal visually with peaks and averages.  
- Dark blue areas show instantaneous peaks (loudest moments).  
- Light blue areas indicate RMS (root mean square), representing average audio levels perceived by the ear.  
- Peaks above zero and below zero indicate louder sounds; the centerline represents silence or zero amplitude.  

### Different Waveform Views  

- Default view: waveform showing volume levels linearly.  
- Spectrogram view: shows frequency components color-coded by hertz values (frequency).  
- Multi-view: combines waveform and spectrogram for detailed analysis.  
- Spectrogram is more relevant for music production, less for podcast editing.  

### Digital vs. Analog Signals  

- Analog signals are continuous audio waves, e.g., voice or music before conversion.  
- Audacity only processes digital signals, which are analog signals converted into numeric data.  
- Microphones digitally sample analog sound at set rates (e.g., 44,100 Hz).  
- Each sample consists of multiple bits (e.g., 32-bit) to accurately recreate the waveform digitally.  

### Sampling Rates & Bit Depth  

- Sample rate: number of samples per second capturing the waveform (common standard: 44,100 Hz for music CDs).  
- Bit depth: the number of bits used to represent each sample (e.g., 32-bit for precision).  
- Higher sample rates and bit depths yield better audio quality.  
- Video audio typically uses 48,000 Hz sample rate.  
- Audacity allows changing project sample rates via settings.  

### Customizing Waveform Appearance  

- Waveforms colors can be changed to differentiate tracks (e.g., blue, red, green, black).  
- Color changes do not affect audio data, only visual distinction useful in mixing multiple tracks.  
- Originally designed for music production, Audacity supports multiple color-coded instrument tracks.  

---

### Structured Mind Map Outline  

#### Understanding the Anatomy of an Audacity Waveform  

##### Basics of the Waveform

- Visual representation of audio signal in Audacity  
- Dark blue: instantaneous peaks (volume spikes)  
- Light blue: RMS value (average volume)  
- Relationship of waveform peaks to audio volume levels  

#### Different Views in Waveforms  

##### Waveform View  

- Default linear display of audio amplitude  

##### Spectrogram View  

- Frequency based color-coded display  
- Useful in music, less so in podcast editing  

##### Multi-view Mode  

- Combines waveform and spectrogram for simultaneous monitoring  

#### Digital and Analog Signals  

##### Analog Signal Definition  

- Continuous real-world sound waves (voice, music, environmental sounds)  

##### Digital Conversion  

- Microphone converts analog signal to digital  
- Sampling rate and bit depth determine digital waveform resolution  

##### Impact on Audacity  

- Audacity processes only digital audio, requiring analog-digital conversion beforehand  

#### Sampling Rates, Bit Depth  

##### Sample Rate Explanation  

- Number of samples per second (44,100 Hz typical for music)  
- Higher rates for video/audio synchronization (48,000 Hz)  

##### Bit Depth Explanation  

- Bits per sample affecting audio quality and detail  
- Example: 32-bit depth for detailed sound capture  

##### Changing Sample Rate in Audacity  

- Accessible via project settings and dropdown menus  
- Important for project compatibility and audio fidelity  

#### Customizing the Appearance of the Waveform  

##### Color Options  

- Blue (default), red, green, black  
- Helps visually separate multiple tracks/instruments  

##### Original Purpose of Audacity  

- Developed for multi-instrument music editing  

##### Practical Benefits  

- Easier user navigation and track identification during editing  
