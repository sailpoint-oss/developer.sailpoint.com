# GetOAuthClientResponse

# GetOAuthClientResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | ID of the OAuth client | [required]
**BusinessName** | **String** | The name of the business the API Client should belong to | [required]
**HomepageUrl** | **String** | The homepage URL associated with the owner of the API Client | [required]
**Name** | **String** | A human-readable name for the API Client. Null for API Clients that were created without a name. | [required]
**Description** | **String** | A description of the API Client | [required]
**AccessTokenValiditySeconds** | **Int32** | The number of seconds an access token generated for this API Client is valid for | [required]
**RefreshTokenValiditySeconds** | **Int32** | The number of seconds a refresh token generated for this API Client is valid for | [required]
**RedirectUris** | **[]String** | A list of the approved redirect URIs used with the authorization_code flow | [required]
**GrantTypes** | **[]GrantType** | A list of OAuth 2.0 grant types this API Client can be used with | [required]
**AccessType** |  **Enum** [  "ONLINE",    "OFFLINE" ] | The access type (online or offline) of this API Client. Null for API Clients that were created without an access type. | [required]
**Type** | **ClientType** |  | [required]
**Internal** | **Boolean** | An indicator of whether the API Client can be used for requests internal to IDN | [required]
**Enabled** | **Boolean** | An indicator of whether the API Client is enabled for use | [required]
**StrongAuthSupported** | **Boolean** | An indicator of whether the API Client supports strong authentication | [required]
**ClaimsSupported** | **Boolean** | An indicator of whether the API Client supports the serialization of SAML claims when used with the authorization_code flow | [required]
**Created** | **System.DateTime** | The date and time, down to the millisecond, when the API Client was created | [required]
**Modified** | **System.DateTime** | The date and time, down to the millisecond, when the API Client was last updated | [required]
**Secret** | **String** |  | [optional] 
**Metadata** | **map[string]AnyType** | Additional metadata of the API Client, as key-value pairs. Null when the API Client has no metadata. | [optional] 
**LastUsed** | **System.DateTime** | The date and time, down to the millisecond, when this API Client was last used to generate an access token. This timestamp does not get updated on every API Client usage, but only once a day. This property can be useful for identifying which API Clients are no longer actively used and can be removed. | [optional] 
**ConsentRequired** | **Boolean** | An indicator of whether users must give consent before the API Client can act for them in the authorization_code flow | [optional] [default to $false]
**ConsentNotification** | **AnyType** | Consent notification settings of the API Client. The API returns null when no consent notification is configured. | [optional] 
**IntegrationId** | **String** | ID of the vendor integration that the API Client belongs to. Null when the API Client does not belong to a vendor integration. | [optional] 
**Scope** | **[]String** | Scopes of the API Client. | [required]

## Examples

- Prepare the resource
```powershell
$GetOAuthClientResponse = Initialize-GetOAuthClientResponse  -Id 2c9180835d2e5168015d32f890ca1581 `
 -BusinessName Acme-Solar `
 -HomepageUrl http://localhost:12345 `
 -Name Demo API Client `
 -Description An API client used for the authorization_code, refresh_token, and client_credentials flows `
 -AccessTokenValiditySeconds 750 `
 -RefreshTokenValiditySeconds 86400 `
 -RedirectUris ["http://localhost:12345"] `
 -GrantTypes ["AUTHORIZATION_CODE","CLIENT_CREDENTIALS","REFRESH_TOKEN"] `
 -AccessType OFFLINE `
 -Type null `
 -Internal false `
 -Enabled true `
 -StrongAuthSupported false `
 -ClaimsSupported false `
 -Created 2017-07-11T18:45:37.098Z `
 -Modified 2018-06-25T20:22:28.104Z `
 -Secret null `
 -Metadata {"clusterId":"76c8c576b729480d8b4c638224b6d20d"} `
 -LastUsed 2017-07-11T18:45:37.098Z `
 -ConsentRequired false `
 -ConsentNotification null `
 -IntegrationId null `
 -Scope ["demo:api-client-scope:first","demo:api-client-scope:second"]
```

- Convert the resource to JSON
```powershell
$GetOAuthClientResponse | ConvertTo-JSON
```


[[Back to top]](#) 

