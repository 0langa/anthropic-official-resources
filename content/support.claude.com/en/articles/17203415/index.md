# Set up Claude for Intune

Claude for Intune is a managed version of Claude for iOS for organizations that use Microsoft Intune. This article explains how to add Claude for Intune in the Microsoft Intune admin center, turn on browser single sign-on (SSO), and tell employees which app to install.

## What is Claude for Intune?

Claude for Intune is built for organizations that manage mobile devices with Microsoft Intune, including organizations that let employees work from personal iPhones and iPads.

- Claude for Intune is a separate app from the standard Claude app. Both are listed on the App Store.

- IT teams can apply Intune app-protection policies to Claude for Intune on company-owned and employee-owned iPhones and iPads.

- It signs in with Microsoft, then your company's SSO page in a browser.

- It supports Intune app-protection policies and Microsoft Entra Conditional Access.

## Requirements

Before you set up Claude for Intune, check that you meet these requirements:

- You have an Enterprise plan. You also have SSO set up for Claude.

- Your organization uses Microsoft Intune, and you have access to the Microsoft Intune admin center. You may have different people as admins performing these tasks.

- A Claude Owner, Primary Owner, or someone who can change SSO settings is available to turn on browser SSO. This is often not the person who manages Intune.

- Employees sign in to Claude for Intune with Microsoft, then your company's SSO. Other sign-in methods such as Login with Email aren't available in Claude for Intune.

- You’re using iOS or iPadOS version 18.0 or later.

- Employees have Claude for Intune version 1.261116 or later.

- Anthropic has enabled Microsoft sign-in for your organization's email domains.

- An admin in your Microsoft Entra tenant has granted admin consent for Claude for Intune. This is required for every organization.

- You have an Intune app-protection policy that includes Claude for Intune and is assigned to everyone who will use it. Assign it before anyone signs in.

- Each employee who will use Claude for Intune has a Microsoft Intune license.

- Each employee has a Claude account, and the email your SSO sends to Claude exactly matches their Entra Mail or UPN, on a domain Anthropic enabled. Mail can't be empty.

- Each employee is a member of your Microsoft Entra tenant. Guest accounts aren't supported in Claude for Intune today.

## Get your organization ready

### 1. Ask Anthropic to enable Microsoft sign-in

Before employees can sign in to Claude for Intune, Anthropic needs to enable Microsoft sign-in for your organization's email domains. First, verify those domains in Claude and, if your SSO provider isn't Microsoft Entra ID, turn on "Require SSO for Claude." Require SSO applies to all Claude apps. If it's already on, there's nothing to change. Then contact your Anthropic account team or support, and tell them which email domains your employees use to sign in.

### 2. Register Claude for Intune in your Entra tenant

Before employees can sign in, an admin in your Microsoft Entra tenant needs to grant admin consent for Claude for Intune. This is required for every organization. It approves the permission Claude for Intune uses to work with Microsoft Intune app protection, and it registers the app in your tenant so you can select it in a Conditional Access policy.

**Grant admin consent.** A tenant admin opens the following URL, replacing {organization} with your tenant ID or domain: `https://login.microsoftonline.com/{organization}/adminconsent?client_id=bb747f0e-002b-4882-9960-916fe00a2b90`

After you select “Accept,” the browser may show a blank page. This is expected. Confirm consent on the Permissions page, as described below. To confirm it worked, in the Microsoft Entra admin center go to Enterprise applications, open "Claude for Intune (Public)", and select Permissions. "Microsoft Mobile Application Management" should be listed on the "Admin consent" tab. If it isn't, select "Grant admin consent" on that page.

**Note:** Employees signing in to Claude for Intune with "Continue with Microsoft" does not grant this consent; an Entra admin has to grant it.

If employees are signed out within a few seconds of signing in, see **[Employees are signed out right after signing in](#h_d28e61fd3f)** below.

Optional. No new Conditional Access rule is needed. To require app protection at sign-in, target the Conditional Access rule at "All resources" with Grant = Require app protection policy. Under **Conditions > Device platforms**, include only "iOS." Without that limit the rule can block sign-in to Entra apps on computers and Android devices. Start in report-only mode with a pilot group, and exclude your emergency access accounts.

This rule covers every Entra app for the users in scope, and they'll need Edge (see **[Turn on browser SSO](#h_f81ad77b42)**). A rule that names only Office 365 or Claude SSO does not cover Claude for Intune. Microsoft Authenticator must be installed on the device.

## Add Claude for Intune in the Microsoft Intune admin center

### 1. Install Claude for Intune on employees’ devices

Create the app-protection policy in step 2 before anyone signs in, otherwise employees are normally signed out right after signing in.

How employees get Claude for Intune depends on how their iPhone or iPad is managed:

- **Personal devices not enrolled in Intune (app protection only):** You don’t need to add or assign the app in Intune. Employees install Claude for Intune from the App Store (it appears there as "**[Claude Intune](https://apps.apple.com/us/app/claude-intune/id6812855318)**") and sign in with "Continue with Microsoft." Your app-protection policy (step 2) applies after they sign in.

  - Optional: to also list it in Company Portal, add it as an iOS store app and assign the user group as "Available with or without enrollment."

- **Devices enrolled with Apple User Enrollment:** Employees install Claude for Intune from the App Store themselves. Intune can’t install an app added as an "iOS store app" on these devices, and Company Portal shows "This device needs to be managed before you can install apps."

- **Company-owned devices enrolled in Intune:** Add Claude for Intune as an iOS store app and assign it to a user or device group using the steps below. Employees install it from Company Portal, or you can make the assignment Required to push it to their devices.

To add Claude for Intune for enrolled company-owned devices:

1. In the Microsoft Intune admin center, select "Apps" from the left side navigation panel:

![](https://downloads.intercomcdn.com/i/o/lupk8zyo/2700192269/ce2bf95a18aba11042da50f4c1ad/dda0f9a2-d585-4b09-ae4f-a1ff70b1e010?expires=1796567400&amp;signature=6968347b400d0ff2a30bd8bfdbec5a962fa4b9c495ac72dc8d52a6154a2aab85&amp;req=dicnFsh3n4NZUPMW1HO4ze7khjfU5GxkAMLV2Uu0R4Ws%2FcJtrcl%2FAiFfBErW%0AYPsA%0A)

2. Under Platforms, select "iOS/iPadOS":

![](https://downloads.intercomcdn.com/i/o/lupk8zyo/2700195036/b70c6c0bdeff5f2b72568ef4943b/67cc834c-5e91-42da-9d3b-1f32c8dd8c05?expires=1796567400&amp;signature=c1af49665561d9e8913a42970bd95e86b210dd0cf5f94a09031e550c5507ca32&amp;req=dicnFsh3mIFcX%2FMW1HO4zeH1oUvit3SQQ7hR7Wh%2Bi71IPPxsJAPZznSRuXHW%0Alf5H%0A)

3. Click "+ Create." For the App type, select the "iOS store app," and click the "Select" button on the bottom:

![](https://downloads.intercomcdn.com/i/o/lupk8zyo/2700195791/9a01290b4189e6a39c473af0a448/cfed06da-f35a-4b22-b687-286ea48864c1?expires=1796567400&amp;signature=92d843c0f2bca7c1e5b01830740c69d4a4204e3cfdf2a0bff3d0d8871857c655&amp;req=dicnFsh3mIZWWPMW1HO4zTni3cAsZJko2SRx6amjj9G1fDXGYsVm6hG%2FCK%2BX%0Adl0N%0A)

4. Search "Claude Intune" and click the "Select" button on the bottom.

5. In **App Information**, set **Minimum operating system** to iOS 18, then click the "Next" button:

![](https://downloads.intercomcdn.com/i/o/lupk8zyo/2700196458/588327ab209e9524c45111a244a1/258697c2-2f82-471b-9104-2bccb1b01614?expires=1796567400&amp;signature=736d9f2ad4ebc35855682a7206522beaba75ce7107d651faab2c78951da47f75&amp;req=dicnFsh3m4VaUfMW1HO4zbxl5Y5ScTUqDNNSLAHCCFp5kD4j4g7%2FKhW12VLS%0AMrnw%0A)

6. For **Assignments**, add the groups that should get the app: under Required to install it automatically, or under Available for enrolled devices so employees can install it from Company Portal. You can use user groups or device groups.

![](https://downloads.intercomcdn.com/i/o/lupk8zyo/2741107114/8f15b0d179a54c2ca4effaad8577/55bed25a-4b20-47b0-9e89-7f8adc86c04f?expires=1796567400&amp;signature=6fd8342459d780853546d2d4267e5b1d2d3fd1faae14e795f1d867e2835a611b&amp;req=dicjF8h%2BmoBeXfMW1HO4zYaZMe65f%2FSamN%2B6UXepdg%2B6%2FDhAD7A%2FciwqNo4A%0AaXrB%0A)

7. Click "Next," review and create.

8. If you assigned the app as Required, it installs automatically; if Available, employees install it from Company Portal.

### 2. Apply an app-protection policy to Claude for Intune

An existing policy that targets "All apps" doesn't cover Claude for Intune. Follow these steps even if you already have one.

1. In the Microsoft Intune admin center, select "Apps" from the left side navigation panel:

![](https://downloads.intercomcdn.com/i/o/lupk8zyo/2700190760/9f6412fe68632cffee29826f7d30/42fdeb30-64af-4089-a976-5094bb6b8292?expires=1796567400&amp;signature=c662fc15ccae14c392765c39214968b269d902b6c893cf734ba57cdb4a319d79&amp;req=dicnFsh3nYZZWfMW1HO4zQwrZIwHVdU4LtTCoSp4D6ofvtWX9O6NyT4I0k0d%0AwG1A%0A)

2. Under **Manage apps**, select "Protection":

![](https://downloads.intercomcdn.com/i/o/lupk8zyo/2700200858/a7ddd4265aeb6d61a7a096297cd5/fc9a1fe2-3d0e-4038-9b2c-f96bd19e4020?expires=1796567400&amp;signature=17f3aadd274dec07fe5230f8880a94d9415a702f3674108c2ff2de74667913ee&amp;req=dicnFst%2BnYlaUfMW1HO4zeBHXBk48%2FrpnJWY0xu8hzKbH4sKRL8mdceDeLQO%0AxeOF%0A)

3. Click "+ Create" and then select "iOS/iPadOS":

![](https://downloads.intercomcdn.com/i/o/lupk8zyo/2700201382/6240e257b2b498b5fa5ac1111561/11ef4f59-aba1-4d2b-ac58-9aec1dd60a4d?expires=1796567400&amp;signature=6f81b67b05b597652b03d4222da174c008cb36da08264d258e811f809876be20&amp;req=dicnFst%2BnIJXW%2FMW1HO4zc89y01TBH1KV2VWh%2B9zzEoI5BUI5j%2BAW0ogItv8%0AGLYP%0A)

4. Enter Name in the **Basics** tab, then click "Next" to **Apps**. Set **Target policy to** "Selected apps." Click "+ Select custom apps":

![](https://downloads.intercomcdn.com/i/o/lupk8zyo/2700201929/2edf45cedc0bc03204f86d01a49e/4d96c12d-962b-43f6-8b3f-668e3247d4c1?expires=1796567400&amp;signature=73a432549afcbfedd287452d96592362cfde965b461fb088330e6a4b7e12d237&amp;req=dicnFst%2BnIhdUPMW1HO4zVmMRJcRVToMKETwku7gMsskj%2BisyuUaADbcAtq8%0A2SDK%0A)

5. Type in the bundle ID `com.anthropic.claudeforintune`. Select it so it appears under **Selected Apps** before clicking "Select":

![](https://downloads.intercomcdn.com/i/o/lupk8zyo/2700202816/3565aea2d1b9c22a5f8d105825c5/3de6d241-6259-463e-a503-a6ca9f2095e0?expires=1796567400&amp;signature=dbb7f0436a94115b590d71b86ec10e38779ae093133988a64813e999f05da534&amp;req=dicnFst%2Bn4leX%2FMW1HO4zf6tYiUtzq1z12LT9vQL0W6vGNMM4V5sgiCooEUP%0A2JpH%0A)

6. In Apps, confirm the bundle ID now appears under **Custom apps** before clicking "Next":

![](https://downloads.intercomcdn.com/i/o/lupk8zyo/2700203780/24ed354ef0de87bf0a0c1bc129a1/46eed662-f488-48ee-a4d1-8a9a76079884?expires=1796567400&amp;signature=2171c6848069dabeb9c175bb0f545c8bef0e2c75d15e5c7664b5cc5a1c7cfab6&amp;req=dicnFst%2BnoZXWfMW1HO4zQd95NOP3c%2Fb8F6Cfy2R7u8juJab7v%2BG%2FUVykogM%0A%2FfIy%0A)

7. Configure the Data protection, Access requirements, and Conditional launch settings as needed.

8. In the **Assignments** tab, assign the policy to a user group that includes everyone who will use Claude for Intune—app-protection policies can only target user groups, not device groups. Make sure it also applies to unmanaged devices: don't limit it to Intune-managed devices with the device-type setting or an assignment filter, even if all your phones are company-owned. A copy of Claude for Intune installed from the App Store can count as unmanaged on an enrolled phone, so the policy skips it and the employee is normally signed out right after signing in. Also check that no excluded group leaves out anyone who will use the app*.*

9. Review and create. Before you continue, check that the policy includes `com.anthropic.claudeforintune`, is assigned to a user group that includes everyone who will use the app, has no excluded group or filter that leaves anyone out, and applies to all device types.

10. The app only becomes "managed" after the user signs in with org credentials post-install (may require a restart).

11. Wait about 30 minutes for the policy to reach your employees. Before you tell employees, test with one person, as described at the end of "Turn on browser SSO."

## Turn on browser SSO

Turning on browser SSO is required for every organization, including those that use Entra for SSO. Turn this on before employees sign in to Claude for Intune. It changes sign-in only for Claude for Intune. Claude on the web, desktop, and the standard mobile apps keep working as they do today, and turning it on doesn't sign anyone out.

Already using Claude for Intune? Ask your account team for migration steps before you turn this on.

| **Setting**                                                       | **What it affects**                                                                     |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Browser SSO                                                       | Only Claude for Intune                                                                  |
| Require SSO for Claude (only needed if your provider isn't Entra) | This setting applies to all Claude apps. If it's already on, there's nothing to change. |

You don't need to change JIT, SCIM, or your SSO mappings.

1. Browser SSO uses your existing Claude SSO sign-in page. If you block that sign-in on iPhones and iPads, Claude for Intune can't finish signing in. Contact your account team before changing the block, since it may also control the standard Claude app and claude.ai in mobile browsers.

2. If an app-protection policy covers Microsoft Edge, add `https://applinks.claude.ai/*` to that policy under **Data protection > Data Transfer > Select managed universal links** (not the exempt list).

3. If Conditional Access requires app protection at sign-in, employees need Microsoft Authenticator and Edge signed in with their work account. In the Claude for Intune policy, set **Restrict web content transfer with other apps** to "Microsoft Edge." If sign-in opens another browser and is refused, make Edge the default browser.

4. If you filter network traffic, allow claude.ai, *.claude.ai, *.anthropic.com, *.claude.com, *.workos.com, Microsoft's sign-in and Intune endpoints, and your SSO pages.

5. A Claude Owner, Primary Owner, or someone who can change SSO settings opens **Organization settings > Organization and access > Security**, turns on "Use browser SSO for Claude for Intune," and confirms the dialog. The setting won't save without confirmation. With centralized management, a parent organization owner or admin uses **admin.claude.com > Organizations > Security**. It can take about 10 minutes to apply.

Have one employee sign in before you tell everyone else. In the Microsoft Intune admin center, go to "Apps," then "Monitor," then "App protection status." Claude for Intune should be listed for that employee with your policy applied.

**Note:** Contact your account team before turning browser SSO off, removing SSO, or removing an enabled domain, because each can stop sign-in to Claude for Intune.

## Tell employees which app to install

Claude for Intune and the standard Claude app are separate apps. Your Intune app-protection policies apply to Claude for Intune.

Wherever your organization requires Intune protection, tell employees on managed or employee-owned iPhones and iPads to install **[Claude for Intune](https://apps.apple.com/us/app/claude-intune/id6812855318)**, not the standard Claude app. If your SSO provider is Entra, employees may see Microsoft sign-in twice. This is expected.

## Employees see "Microsoft sign-in isn't available for your organization's email domain"

Check that **Use browser SSO for Claude for Intune** is on. A Claude Owner can turn it on under **Organization settings > Organization and access > Security**, then confirm the dialog. It can take about 10 minutes to apply. If it's on, ask your Anthropic account team or support to confirm your domain is enabled.

## Employees are signed out right after signing in

Sign-in appears to work, then Claude for Intune returns to the sign-in screen with the message "Couldn’t sign in with Microsoft," usually followed by "Enrollment error code" and a number. Examples of error codes include:

- 225: No app-protection policy applies to the employee.

- 203: Usually, admin consent is missing.

- 200: The employee doesn't have an Intune license.

- 216: Intune didn't answer in time. Have the employee try again. If it repeats, see the company network or VPN check below.

If it happens once, have the employee try again on a stable connection. If it happens every time, the fix is in your Intune or Entra setup. Check both causes below, because fixing one can reveal the other.

Most often, no app-protection policy applies to that employee. Check that:

1. An iOS/iPadOS app-protection policy includes the custom app `com.anthropic.claudeforintune` under **Selected apps**. A policy that targets "All apps" doesn't cover it.

2. The policy is assigned to a user group that includes the employee.

3. No excluded group or assignment filter leaves the employee out.

4. The policy applies to all device types, not only Intune-managed devices.

5. The employee has a Microsoft Intune license.

6. About 30 minutes have passed since your last change.

Less often, admin consent is missing. Follow the steps in **[Register Claude for Intune in your Entra tenant](#h_4889891bcc)** to confirm it. After granting admin consent, ask employees to delete Claude for Intune, reinstall it, and sign in again.

To tell the two apart, open the Microsoft Entra admin center and go to "Sign-in logs," then "User sign-ins (non-interactive)." Filter by the application "Claude for Intune (Public)." A failed entry for the resource "Microsoft Mobile Application Management" points to admin consent or a Conditional Access policy. If every entry succeeded, check the app-protection policy.

If it happens only on your company network or VPN, check that the network allows Microsoft Intune’s endpoints and doesn’t inspect their TLS traffic.

If employees are still signed out, contact Anthropic support with the employee’s email address, the time they tried to sign in (with time zone), and the app version. We can look up the cause.