import{n as e,r as t}from"../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={code:"code",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",ul:"ul",...e(),...t.components},{LessonDownloads:i,Video:o}=r;return i||a("LessonDownloads",!0),o||a("Video",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(o,{youtubeId:"YKjCxFVbm3A",title:"Image support"}),`
`,(0,n.jsxs)(r.p,{children:["Download ",(0,n.jsx)(r.code,{children:"notebooks.zip"})," and ",(0,n.jsx)(r.code,{children:"images.zip"})," from the Downloads section at the end of this lesson, and unzip them. Put ",(0,n.jsx)(r.code,{children:"002_images.ipynb"})," and the ",(0,n.jsx)(r.code,{children:"images"})," folder in the same folder as your ",(0,n.jsx)(r.code,{children:".env"})," file."]}),`
`,(0,n.jsxs)(r.p,{children:["The notebook needs an older version of the Anthropic Python SDK. To install that version, run ",(0,n.jsx)(r.code,{children:'%pip install "anthropic<1" python-dotenv'})," in a new cell, then restart the notebook's kernel."]}),`
`,(0,n.jsxs)(r.p,{children:["To try this lesson's Python code, paste it into the notebook's last cell. Then replace ",(0,n.jsx)(r.code,{children:"image.png"})," with the path to a sample image, such as ",(0,n.jsx)(r.code,{children:"images/prop7.png"}),"."]}),`
`,(0,n.jsx)(r.p,{children:"Claude's vision capabilities let you include images in your messages and ask Claude to analyze them in countless ways. You can ask Claude to describe what's in an image, compare multiple images, count objects, or perform complex visual analysis tasks."}),`
`,(0,n.jsx)(r.h2,{id:"image-handling-basics",children:"Image Handling Basics"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./98c768b5f76c.jpg",alt:"A slide with an older version of the image limits and token formula listed below, beside the image block and text block code also shown below."})}),`
`,(0,n.jsx)(r.p,{children:"There are several important limitations to keep in mind when working with images:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Up to 600 images across all messages in a single request (100 for models with a 200k-token context window)"}),`
`,(0,n.jsx)(r.li,{children:"Max size of 10MB per image, measured after base64 encoding"}),`
`,(0,n.jsx)(r.li,{children:"When sending one image: max height/width of 8000px"}),`
`,(0,n.jsx)(r.li,{children:"When sending multiple images: max height/width of 2000px"}),`
`,(0,n.jsx)(r.li,{children:"Images can be included as base64 encoding or a URL to the image"}),`
`,(0,n.jsxs)(r.li,{children:["Each image counts as tokens based on its dimensions: ",(0,n.jsx)(r.code,{children:"tokens = ⌈width / 28⌉ × ⌈height / 28⌉"})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"To send an image to Claude, you include an image block in your user message alongside text blocks. Here's the structure:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import base64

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
`})}),`
`,(0,n.jsx)(r.h2,{id:"message-flow",children:"Message Flow"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./2e3de7bc7594.jpg",alt:'Our server sends a user message with an image block of raw image data and a text block; Claude replies "I see a tall tree".'})}),`
`,(0,n.jsx)(r.p,{children:"The conversation works just like text-only interactions. Your server sends a user message containing both image and text blocks to Claude, and Claude responds with a text block containing its analysis."}),`
`,(0,n.jsx)(r.h2,{id:"prompting-techniques",children:"Prompting Techniques"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./89054de9a366.jpg",alt:`A photo labeled "Image has 12 marbles" with a count question, and Claude's reply of 13 marbles marked wrong by a red X.`})}),`
`,(0,n.jsx)(r.p,{children:`The key to getting good results with images is applying the same prompting engineering techniques you'd use with text. Simple prompts often lead to poor results. For example, asking "How many marbles are in this image?" might return an incorrect count.`}),`
`,(0,n.jsx)(r.p,{children:"You can dramatically improve Claude's accuracy by:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Providing detailed guidelines and analysis steps"}),`
`,(0,n.jsx)(r.li,{children:"Using one-shot or multi-shot examples"}),`
`,(0,n.jsx)(r.li,{children:"Breaking down complex tasks into smaller steps"}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:"step-by-step-analysis",children:"Step-by-Step Analysis"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./6cec588debfe.jpg",alt:'With the marbles photo and methodology prompt below, Claude replies "I count 12 marbles in this image", with a green check.'})}),`
`,(0,n.jsx)(r.p,{children:"Instead of a simple question, provide Claude with a methodology:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{children:`Analyze this image of marbles and determine the exact count using this methodology:
1. Begin by identifying each unique marble one at a time. Assign each a number as you identify it.
2. Verify your result by counting with a different method. Start from the bottom-left corner and work row by row, from left to right.

What is the exact, verified number of marbles in this image?
`})}),`
`,(0,n.jsx)(r.h3,{id:"one-shot-examples",children:"One-Shot Examples"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./0dd5c0bdeb2a.jpg",alt:"Prompt says a marble photo has 11 marbles, then asks about a second photo; Claude answers 12, with a green check."})}),`
`,(0,n.jsx)(r.p,{children:"You can also improve accuracy by providing examples within your message. Include an image with a known count, state the correct answer, then ask about your target image. This gives Claude a reference point for the type of analysis you want."}),`
`,(0,n.jsx)(r.h2,{id:"real-world-example-fire-risk-assessment",children:"Real-World Example: Fire Risk Assessment"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./cee23b7082e8.jpg",alt:"Satellite photo of a house ringed by dense tree canopy, with arrows marking the three fire risks listed below."})}),`
`,(0,n.jsx)(r.p,{children:"Here's a practical application: automating fire risk assessments for home insurance. Instead of sending inspectors to every property, insurance companies can use satellite imagery and Claude's analysis."}),`
`,(0,n.jsx)(r.p,{children:"The system analyzes satellite images to identify:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Dense, close-packed trees near the residence"}),`
`,(0,n.jsx)(r.li,{children:"Difficult access routes for emergency services"}),`
`,(0,n.jsx)(r.li,{children:"Branches overhanging the residence"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:'Rather than a simple prompt like "provide a fire risk score," a well-structured prompt breaks down the analysis into specific steps:'}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{children:`Analyze the attached satellite image of a property with these specific steps:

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
`})}),`
`,(0,n.jsx)(r.p,{children:"This detailed prompt guides Claude through a systematic analysis, resulting in much more accurate and useful assessments than a simple request would provide."}),`
`,(0,n.jsx)(r.p,{children:"Remember: the same prompting techniques that work for text apply to images. Invest time in crafting detailed, structured prompts rather than relying on simple questions if you want reliable results."}),`
`,(0,n.jsx)(i,{})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["LessonDownloads","Video"];export{i as default};