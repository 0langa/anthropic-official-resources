import{n as e,r as t}from"../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={code:"code",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{LessonDownloads:i,Video:o}=r;return i||a("LessonDownloads",!0),o||a("Video",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(o,{youtubeId:"EaIpUid5lL8",title:"Tool functions"}),`
`,(0,n.jsxs)(r.p,{children:["Download ",(0,n.jsx)(r.code,{children:"notebooks.zip"})," from the Downloads section at the end of this lesson, and unzip it. Put ",(0,n.jsx)(r.code,{children:"001_tools.ipynb"})," in the same folder as your ",(0,n.jsx)(r.code,{children:".env"})," file."]}),`
`,(0,n.jsxs)(r.p,{children:["The notebook needs an older version of the Anthropic Python SDK. To install that version, run ",(0,n.jsx)(r.code,{children:'%pip install "anthropic<1" python-dotenv'})," in a new cell, then restart the notebook's kernel."]}),`
`,(0,n.jsx)(r.p,{children:"When building AI applications with Claude, you'll often need to give it access to real-time information or the ability to perform actions. This is where tool functions come in - they're Python functions that Claude can call when it needs additional data to help users."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./dda5ecca119b.png",alt:"Claude needs to know the current date and time, isn't perfect with date time addition, and we need a way to set a reminder."})}),`
`,(0,n.jsx)(r.p,{children:"The image above shows three essential tools we'll be implementing: getting the current date/time, adding duration to dates, and setting reminders. Let's start with the first one."}),`
`,(0,n.jsx)(r.h2,{id:"what-are-tool-functions",children:"What Are Tool Functions?"}),`
`,(0,n.jsx)(r.p,{children:'A tool function is a plain Python function that gets executed automatically when Claude decides it needs extra information to help a user. For example, if someone asks "What time is it?", Claude would call your date/time tool to get the current time.'}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./e09d44852376.png",alt:"The get_weather function: it raises a ValueError if location is empty, then calls a weather API and returns JSON."})}),`
`,(0,n.jsx)(r.p,{children:"Here's an example of a weather tool function. Notice how it validates inputs and provides clear error messages - these are important best practices."}),`
`,(0,n.jsx)(r.h2,{id:"best-practices-for-tool-functions",children:"Best Practices for Tool Functions"}),`
`,(0,n.jsx)(r.p,{children:"When writing tool functions, follow these guidelines:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Use descriptive names:"})," Both your function name and parameter names should clearly indicate their purpose"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Validate inputs:"})," Check that required parameters aren't empty or invalid, and raise errors when they are"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Provide meaningful error messages:"})," Claude can see error messages and might retry the function call with corrected parameters"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:'The validation is particularly important because Claude learns from errors. If you raise a clear error like "Location cannot be empty", Claude might try calling the function again with a proper location value.'}),`
`,(0,n.jsx)(r.h2,{id:"building-your-first-tool-function",children:"Building Your First Tool Function"}),`
`,(0,n.jsx)(r.p,{children:"Let's create a function to get the current date and time. This function will accept a date format parameter so Claude can request the time in different formats:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`from datetime import datetime

def get_current_datetime(date_format="%Y-%m-%d %H:%M:%S"):
    if not date_format:
        raise ValueError("date_format cannot be empty")
    return datetime.now().strftime(date_format)
`})}),`
`,(0,n.jsx)(r.p,{children:"This function uses Python's datetime module to get the current time and format it according to the provided format string. The default format gives us year-month-day hour:minute:second."}),`
`,(0,n.jsx)(r.p,{children:"You can test it with different formats:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`# Default format: "2024-01-15 14:30:25"
get_current_datetime()

# Just hour and minute: "14:30"
get_current_datetime("%H:%M")
`})}),`
`,(0,n.jsx)(r.p,{children:"The validation check ensures Claude can't pass an empty string for the date format. While this specific error is unlikely, it demonstrates the pattern of validating inputs and providing helpful error messages that Claude can learn from."}),`
`,(0,n.jsx)(r.h2,{id:"next-steps",children:"Next Steps"}),`
`,(0,n.jsx)(r.p,{children:"Creating the function is just the first step. Next, you'll need to write a JSON schema that describes the function to Claude, then integrate it into your chat system. This tool function approach gives Claude powerful capabilities while keeping your code organized and maintainable."}),`
`,(0,n.jsx)(i,{})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["LessonDownloads","Video"];export{i as default};