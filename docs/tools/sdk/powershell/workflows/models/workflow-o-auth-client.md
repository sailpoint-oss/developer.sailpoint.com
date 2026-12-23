# WorkflowOAuthClient

# WorkflowOAuthClient

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | OAuth client ID for the trigger. This is a UUID generated upon creation. | [optional] 
**Secret** | **String** | OAuthClient secret. | [optional] 
**IntegrationId** | **String** | Vendor integration ID of the OAuth client, or null for a personal client. | [optional] 
**Url** | **String** | URL for the external trigger to invoke | [optional] 

## Examples

- Prepare the resource
```powershell
$WorkflowOAuthClient = Initialize-WorkflowOAuthClient  -Id 1a58c03a6bf64dc2876f6988c6e2c7b7 `
 -Secret 00cc24a7fe810fe06a7cb38bc168ae104d703c7abb296f9944dc68e69ddb578b `
 -IntegrationId null `
 -Url https://example-tenant.api.identitynow.com/workflows/v1/execute/external/c17bea3a-574d-453c-9e04-4365fbf5af0b
```

- Convert the resource to JSON
```powershell
$WorkflowOAuthClient | ConvertTo-JSON
```


[[Back to top]](#) 

