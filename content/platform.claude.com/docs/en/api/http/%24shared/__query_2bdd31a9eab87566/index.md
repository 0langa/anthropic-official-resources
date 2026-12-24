# Shared

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/$shared).

##### Models



APIErrorObject object{ type: "api\_error", message }



type: "api\_error"

defaultapi\_error



message: string

defaultInternal server error



AuthenticationError object{ type: "authentication\_error", message }



type: "authentication\_error"

defaultauthentication\_error



message: string

defaultAuthentication error



BillingError object{ type: "billing\_error", message }



type: "billing\_error"

defaultbilling\_error



message: string

defaultBilling error



ErrorObject = [InvalidRequestError](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01) or [AuthenticationError](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01) or [BillingError](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01) or 6 more

One of the following:



InvalidRequestError object{ type: "invalid\_request\_error", message }



type: "invalid\_request\_error"

defaultinvalid\_request\_error



message: string

defaultInvalid request



AuthenticationError object{ type: "authentication\_error", message }



type: "authentication\_error"

defaultauthentication\_error



message: string

defaultAuthentication error



BillingError object{ type: "billing\_error", message }



type: "billing\_error"

defaultbilling\_error



message: string

defaultBilling error



PermissionError object{ type: "permission\_error", message }



type: "permission\_error"

defaultpermission\_error



message: string

defaultPermission denied



NotFoundError object{ type: "not\_found\_error", message }



type: "not\_found\_error"

defaultnot\_found\_error



message: string

defaultNot found



RateLimitError object{ type: "rate\_limit\_error", message }



type: "rate\_limit\_error"

defaultrate\_limit\_error



message: string

defaultRate limited



GatewayTimeoutError object{ type: "timeout\_error", message }



type: "timeout\_error"

defaulttimeout\_error



message: string

defaultRequest timeout



APIErrorObject object{ type: "api\_error", message }



type: "api\_error"

defaultapi\_error



message: string

defaultInternal server error



OverloadedError object{ type: "overloaded\_error", message }



type: "overloaded\_error"

defaultoverloaded\_error



message: string

defaultOverloaded



ErrorResponse object{ type: "error", error, request\_id }



type: "error"

defaulterror



error: [ErrorObject](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01)

One of the following:



InvalidRequestError object{ type: "invalid\_request\_error", message }



type: "invalid\_request\_error"

defaultinvalid\_request\_error



message: string

defaultInvalid request



AuthenticationError object{ type: "authentication\_error", message }



type: "authentication\_error"

defaultauthentication\_error



message: string

defaultAuthentication error



BillingError object{ type: "billing\_error", message }



type: "billing\_error"

defaultbilling\_error



message: string

defaultBilling error



PermissionError object{ type: "permission\_error", message }



type: "permission\_error"

defaultpermission\_error



message: string

defaultPermission denied



NotFoundError object{ type: "not\_found\_error", message }



type: "not\_found\_error"

defaultnot\_found\_error



message: string

defaultNot found



RateLimitError object{ type: "rate\_limit\_error", message }



type: "rate\_limit\_error"

defaultrate\_limit\_error



message: string

defaultRate limited



GatewayTimeoutError object{ type: "timeout\_error", message }



type: "timeout\_error"

defaulttimeout\_error



message: string

defaultRequest timeout



APIErrorObject object{ type: "api\_error", message }



type: "api\_error"

defaultapi\_error



message: string

defaultInternal server error



OverloadedError object{ type: "overloaded\_error", message }



type: "overloaded\_error"

defaultoverloaded\_error



message: string

defaultOverloaded

request\_id: string or null



ErrorType = "invalid\_request\_error" or "authentication\_error" or "permission\_error" or 6 more

One of the following:

"invalid\_request\_error"

"authentication\_error"

"permission\_error"

"not\_found\_error"

"rate\_limit\_error"

"timeout\_error"

"overloaded\_error"

"api\_error"

"billing\_error"



GatewayTimeoutError object{ type: "timeout\_error", message }



type: "timeout\_error"

defaulttimeout\_error



message: string

defaultRequest timeout



InvalidRequestError object{ type: "invalid\_request\_error", message }



type: "invalid\_request\_error"

defaultinvalid\_request\_error



message: string

defaultInvalid request



NotFoundError object{ type: "not\_found\_error", message }



type: "not\_found\_error"

defaultnot\_found\_error



message: string

defaultNot found



OverloadedError object{ type: "overloaded\_error", message }



type: "overloaded\_error"

defaultoverloaded\_error



message: string

defaultOverloaded



PermissionError object{ type: "permission\_error", message }



type: "permission\_error"

defaultpermission\_error



message: string

defaultPermission denied



RateLimitError object{ type: "rate\_limit\_error", message }



type: "rate\_limit\_error"

defaultrate\_limit\_error



message: string

defaultRate limited

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2F%24shared+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
