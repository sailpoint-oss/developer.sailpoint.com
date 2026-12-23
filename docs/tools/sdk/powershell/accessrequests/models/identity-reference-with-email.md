# IdentityReferenceWithEmail

# IdentityReferenceWithEmail

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** |  **Enum** [  "IDENTITY",    "GOVERNANCE_GROUP" ] | DTO type of the referenced object. | [optional] 
**Id** | **String** | ID of the referenced object. | [optional] 
**Name** | **String** | Display name of the referenced object. | [optional] 
**Email** | **String** | Email address of the referenced identity. Null for governance groups or when the identity has no email address. | [optional] 

## Examples

- Prepare the resource
```powershell
$IdentityReferenceWithEmail = Initialize-IdentityReferenceWithEmail  -Type IDENTITY `
 -Id 2c3780a46faadee4016fb4e018c20652 `
 -Name Allen Albertson `
 -Email allen.albertson@example.com
```

- Convert the resource to JSON
```powershell
$IdentityReferenceWithEmail | ConvertTo-JSON
```


[[Back to top]](#) 

