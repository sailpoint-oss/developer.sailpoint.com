# OwnerReference

# OwnerReference

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | ID of the owner. | [optional] 
**Name** | **String** | Name of the owner. | [optional] 
**Type** | **String** | Type of the owner. | [optional] 
**Email** | **String** | Email address of the owner. | [optional] 
**Primary** | **Boolean** | Indicates whether this is the primary owner. | [optional] [default to $false]
**Direct** | **Boolean** | Indicates whether the owner is assigned directly. | [optional] [default to $false]

## Examples

- Prepare the resource
```powershell
$OwnerReference = Initialize-OwnerReference  -Id 2c9180867624cbd7017642d8c8c81f67 `
 -Name colin.mckibben `
 -Type IDENTITY `
 -Email colin.mckibben@sailpoint.com `
 -Primary true `
 -Direct true
```

- Convert the resource to JSON
```powershell
$OwnerReference | ConvertTo-JSON
```


[[Back to top]](#) 

