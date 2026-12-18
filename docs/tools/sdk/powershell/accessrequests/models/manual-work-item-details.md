# ManualWorkItemDetails

# ManualWorkItemDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Forwarded** | **Boolean** | True if the request for this item was forwarded from one owner to another. | [optional] [default to $false]
**OriginalOwner** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**CurrentOwner** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**Modified** | **System.DateTime** | Time at which item was modified. | [optional] 
**Status** | **ManualWorkItemState** |  | [optional] 
**ForwardHistory** | [**[]ApprovalForwardHistory**](approval-forward-history) | The history of approval forward action. | [optional] 
**CurrentOwners** | [**[]ApprovalOwnerGroupReference**](approval-owner-group-reference) | Current owners of the work item, when it is assigned to several owners or owner groups. | [optional] 
**ReviewedBy** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**ReviewedByIdentities** | [**[]ApprovalDecisionReference**](approval-decision-reference) | Identities or groups that reviewed the item, with their decisions. | [optional] 

## Examples

- Prepare the resource
```powershell
$ManualWorkItemDetails = Initialize-ManualWorkItemDetails  -Forwarded true `
 -OriginalOwner null `
 -CurrentOwner null `
 -Modified 2019-08-23T18:52:57.398Z `
 -Status null `
 -ForwardHistory null `
 -CurrentOwners null `
 -ReviewedBy null `
 -ReviewedByIdentities null
```

- Convert the resource to JSON
```powershell
$ManualWorkItemDetails | ConvertTo-JSON
```


[[Back to top]](#) 

