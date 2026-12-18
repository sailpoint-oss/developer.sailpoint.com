# EntitlementDocumentAllOfOwner

# EntitlementDocumentAllOfOwner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | ID of the owner. | [optional] 
**Name** | **String** | Name of the owner. | [optional] 
**Type** | **String** | Type of the owner. | [optional] 

## Examples

- Prepare the resource
```powershell
$EntitlementDocumentAllOfOwner = Initialize-EntitlementDocumentAllOfOwner  -Id 2c918089796ba06c01798018af8d4161 `
 -Name Tyler Mairose `
 -Type IDENTITY
```

- Convert the resource to JSON
```powershell
$EntitlementDocumentAllOfOwner | ConvertTo-JSON
```


[[Back to top]](#) 

