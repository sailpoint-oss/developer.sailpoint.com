# ApprovalOwnerGroupReference

# ApprovalOwnerGroupReference

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **String** | Type of the owner. | [optional] 
**Id** | **String** | ID of the owner. | [optional] 
**Name** | **String** | Display name of the owner. | [optional] 
**SerialOrder** | **Int32** | Position of this owner in a serial approval chain. | [optional] 
**Members** | [**[]IdentityReferenceWithEmail**](identity-reference-with-email) | Members of the owner group. | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalOwnerGroupReference = Initialize-ApprovalOwnerGroupReference  -Type GOVERNANCE_GROUP `
 -Id 2c9180835d2e5168015d32f890ca1581 `
 -Name Finance Approvers `
 -SerialOrder 0 `
 -Members null
```

- Convert the resource to JSON
```powershell
$ApprovalOwnerGroupReference | ConvertTo-JSON
```


[[Back to top]](#) 

