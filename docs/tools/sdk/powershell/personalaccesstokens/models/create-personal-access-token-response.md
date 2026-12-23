# CreatePersonalAccessTokenResponse

# CreatePersonalAccessTokenResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | The ID of the personal access token (to be used as the username for Basic Auth). | [required]
**Secret** | **String** | **Secret.** The secret of the personal access token (to be used as the password for Basic Auth). The API returns it only in this response. Store it in a safe place. | [required]
**Scope** | **[]String** | Scopes of the personal  access token. | [required]
**Name** | **String** | The name of the personal access token. Cannot be the same as other personal access tokens owned by a user. | [required]
**Owner** | [**PatOwner**](pat-owner) |  | [required]
**Created** | **System.DateTime** | The date and time, down to the millisecond, when this personal access token was created. | [required]
**AccessTokenValiditySeconds** | **Int32** | Number of seconds an access token is valid when generated using this Personal Access Token. If no value is specified, the token will be created with the default value of 43200. | [required]
**ExpirationDate** | **System.DateTime** | Date and time, down to the millisecond, when this personal access token will expire. If not provided, the token will expire 6 months after its creation date. The value must be a valid date-time string between the current date and 6 months from the creation date. | [required]
**UserAwareTokenNeverExpires** | **Boolean** | Indicates that the user who created this personal access token acknowledged that the token never expires. `true` when the token was created without an `expirationDate`. | [optional] [default to $false]
**IntegrationId** | **String** | ID of the vendor integration that the personal access token belongs to. Null when the token does not belong to a vendor integration. | [optional] 
**SendNotifications** | **Boolean** | Indicates whether notifications are sent about this personal access token, for example before it expires. | [optional] [default to $false]

## Examples

- Prepare the resource
```powershell
$CreatePersonalAccessTokenResponse = Initialize-CreatePersonalAccessTokenResponse  -Id 86f1dc6fe8f54414950454cbb11278fa `
 -Secret 1d1bef2b9f426383447f64f69349fc7cac176042578d205c256ba3f37c59adb9 `
 -Scope ["demo:personal-access-token-scope:first","demo:personal-access-token-scope:second"] `
 -Name NodeJS Integration `
 -Owner null `
 -Created 2017-07-11T18:45:37.098Z `
 -AccessTokenValiditySeconds 36900 `
 -ExpirationDate 2018-01-11T18:45:37.098Z `
 -UserAwareTokenNeverExpires false `
 -IntegrationId null `
 -SendNotifications false
```

- Convert the resource to JSON
```powershell
$CreatePersonalAccessTokenResponse | ConvertTo-JSON
```


[[Back to top]](#) 

