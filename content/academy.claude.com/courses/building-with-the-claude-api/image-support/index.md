Lesson 40 of 67 · Building with the Claude APIImage support



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Image support

Lesson 4010 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fimage-support)

Embedded media: https://www.youtube-nocookie.com/embed/YKjCxFVbm3A?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=YKjCxFVbm3A)

Download `notebooks.zip` and `images.zip` from the Downloads section at the end of this lesson, and unzip them. Put `002_images.ipynb` and the `images` folder in the same folder as your `.env` file.

The notebook needs an older version of the Anthropic Python SDK. To install that version, run `%pip install "anthropic<1" python-dotenv` in a new cell, then restart the notebook's kernel.

To try this lesson's Python code, paste it into the notebook's last cell. Then replace `image.png` with the path to a sample image, such as `images/prop7.png`.

Claude's vision capabilities let you include images in your messages and ask Claude to analyze them in countless ways. You can ask Claude to describe what's in an image, compare multiple images, count objects, or perform complex visual analysis tasks.

## Image Handling Basics[](https://academy.claude.com/courses/building-with-the-claude-api/image-support)

![A slide with an older version of the image limits and token formula listed below, beside the image block and text block code also shown below.](https://academy.claude.com/assets/media/98c768b5f76c2323de2b36964b308e2de4ad89ee155b489ac419e0aeab21b045.jpg)

There are several important limitations to keep in mind when working with images:

- Up to 600 images across all messages in a single request (100 for models with a 200k-token context window)
- Max size of 10MB per image, measured after base64 encoding
- When sending one image: max height/width of 8000px
- When sending multiple images: max height/width of 2000px
- Images can be included as base64 encoding or a URL to the image
- Each image counts as tokens based on its dimensions: `tokens = ⌈width / 28⌉ × ⌈height / 28⌉`

To send an image to Claude, you include an image block in your user message alongside text blocks. Here's the structure:

python

```
import base64

with open("image.png", "rb") as f:
    image_bytes = base64.standard_b64encode(f.read()).decode("utf-8")

messages = []

add_user_message(messages, [
    # Image Block
    {
        "type": "image",
        "source": {
            "type": "base64",
            "media_type": "image/png",
            "data": image_bytes,
        }
    },
    # Text Block
    {
        "type": "text",
        "text": "What do you see in this image?"
    }
])

chat(messages)
```

## Message Flow[](https://academy.claude.com/courses/building-with-the-claude-api/image-support)

![Our server sends a user message with an image block of raw image data and a text block; Claude replies "I see a tall tree".](https://academy.claude.com/assets/media/2e3de7bc759472bad884263d83f216e3b4a429052afd5a01a1359acd4137788a.jpg)

The conversation works just like text-only interactions. Your server sends a user message containing both image and text blocks to Claude, and Claude responds with a text block containing its analysis.

## Prompting Techniques[](https://academy.claude.com/courses/building-with-the-claude-api/image-support)

![A photo labeled "Image has 12 marbles" with a count question, and Claude's reply of 13 marbles marked wrong by a red X.](https://academy.claude.com/assets/media/89054de9a3667eb929a019f59efb5db86e9f3a95713b6fa67925a98be65293ee.jpg)

The key to getting good results with images is applying the same prompting engineering techniques you'd use with text. Simple prompts often lead to poor results. For example, asking "How many marbles are in this image?" might return an incorrect count.

You can dramatically improve Claude's accuracy by:

- Providing detailed guidelines and analysis steps
- Using one-shot or multi-shot examples
- Breaking down complex tasks into smaller steps

### Step-by-Step Analysis[](https://academy.claude.com/courses/building-with-the-claude-api/image-support)

![With the marbles photo and methodology prompt below, Claude replies "I count 12 marbles in this image", with a green check.](https://academy.claude.com/assets/media/6cec588debfe41c1968153ee66e3a161fa086e614f9ef28ba0cfb5176e2cff58.jpg)

Instead of a simple question, provide Claude with a methodology:

```
Analyze this image of marbles and determine the exact count using this methodology:
1. Begin by identifying each unique marble one at a time. Assign each a number as you identify it.
2. Verify your result by counting with a different method. Start from the bottom-left corner and work row by row, from left to right.

What is the exact, verified number of marbles in this image?
```



### One-Shot Examples[](https://academy.claude.com/courses/building-with-the-claude-api/image-support)

![Prompt says a marble photo has 11 marbles, then asks about a second photo; Claude answers 12, with a green check.](https://academy.claude.com/assets/media/0dd5c0bdeb2a02989bf35771a4fabb86e4c6cc8acc45ba3e74d887f1e9825931.jpg)

You can also improve accuracy by providing examples within your message. Include an image with a known count, state the correct answer, then ask about your target image. This gives Claude a reference point for the type of analysis you want.

## Real-World Example: Fire Risk Assessment[](https://academy.claude.com/courses/building-with-the-claude-api/image-support)

![Satellite photo of a house ringed by dense tree canopy, with arrows marking the three fire risks listed below.](https://academy.claude.com/assets/media/cee23b7082e886a69fbe447eb40637e2c9d1bb60fafbd7b04756588c3439f043.jpg)

Here's a practical application: automating fire risk assessments for home insurance. Instead of sending inspectors to every property, insurance companies can use satellite imagery and Claude's analysis.

The system analyzes satellite images to identify:

- Dense, close-packed trees near the residence
- Difficult access routes for emergency services
- Branches overhanging the residence

Rather than a simple prompt like "provide a fire risk score," a well-structured prompt breaks down the analysis into specific steps:

```
Analyze the attached satellite image of a property with these specific steps:

1. Residence identification: Locate the primary residence on the property by looking for:
   - The largest roofed structure
   - Typical residential features (driveway connection, regular geometry)
   - Distinction from other structures (garages, sheds, pools)

2. Tree overhang analysis: Examine all trees near the primary residence:
   - Identify any trees whose canopy extends directly over any portion of the roof
   - Estimate the percentage of roof covered by overhanging branches (0-25%, 25-50%, 50-75%, 75%+)
   - Note particularly dense areas of overhang

3. Fire risk assessment: For any overhanging trees, evaluate:
   - Potential wildfire vulnerability (ember catch points, continuous fuel paths to structure)
   - Proximity to chimneys, vents, or other roof openings if visible
   - Areas where branches create a "bridge" between wildland vegetation and the structure

4. Defensible space identification: Assess the property's overall vegetative structure:
   - Identify if trees connect to form a continuous canopy over or near the home
   - Note any obvious fuel ladders (vegetation that can carry fire from ground to tree to roof)

5. Fire risk rating: Based on your analysis, assign a Fire Risk Rating from 1-4:
   - Rating 1 (Low Risk): No tree branches overhanging the roof, good defensible space around the home
   - Rating 2 (Moderate Risk): Minimal overhang (<25% of roof), some separation between tree canopies
   - Rating 3 (High Risk): Significant overhang (25-50% of roof), connected tree canopies, multiple vulnerability points
   - Rating 4 (Severe Risk): Extensive overhang (>50% of roof), dense vegetation against structure

For each item above (1-5), write one sentence summarizing your findings, with your final response being the numerical rating.
```



This detailed prompt guides Claude through a systematic analysis, resulting in much more accurate and useful assessments than a simple request would provide.

Remember: the same prompting techniques that work for text apply to images. Invest time in crafting detailed, structured prompts rather than relying on simple questions if you want reliable results.

## Downloads

- 

  ### Notebooks (notebooks.zip)

  Includes 002\_images.ipynb, the notebook for this lesson.

  [Download](https://academy.claude.com/assets/v1/notebooks-gcmbb3fl.zip)
- 

  ### Sample images (images.zip)

  Contains the images folder, with seven satellite images of houses.

  [Download](https://academy.claude.com/assets/v1/images-b6f3ouqk.zip)

Was this helpful?
