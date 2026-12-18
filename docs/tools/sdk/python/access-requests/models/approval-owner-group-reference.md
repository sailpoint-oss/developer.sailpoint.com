# ApprovalOwnerGroupReference

# ApprovalOwnerGroupReference

An owner of the approval step. For a governance group or owner group, `members` lists the identities in the group.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **str** | Type of the owner. | [optional] 
**id** | **str** | ID of the owner. | [optional] 
**name** | **str** | Display name of the owner. | [optional] 
**serial_order** | **int** | Position of this owner in a serial approval chain. | [optional] 
**members** | [**[]IdentityReferenceWithEmail**](identity-reference-with-email) | Members of the owner group. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.approval_owner_group_reference import ApprovalOwnerGroupReference

approval_owner_group_reference = ApprovalOwnerGroupReference(
type='GOVERNANCE_GROUP',
id='2c9180835d2e5168015d32f890ca1581',
name='Finance Approvers',
serial_order=0,
members=[
                    sailpoint.access_requests.models.identity_reference_with_email.Identity Reference With Email(
                        type = 'IDENTITY', 
                        id = '2c3780a46faadee4016fb4e018c20652', 
                        name = 'Allen Albertson', 
                        email = 'allen.albertson@example.com', )
                    ]
)

```
[[Back to top]](#) 

