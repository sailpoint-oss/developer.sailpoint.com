# IdentityAccountSelections

# IdentityAccountSelections


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**requested_items** | [**[]RequestedItemAccountSelections**](requested-item-account-selections) | Available account selections for the identity, per requested item | [optional] 
**accounts_selection_required_for_user** | **bool** | A boolean indicating whether any account selections will be required for the user to raise an access request | [optional] [default to False]
**access_request_blocked** | **bool** | True when at least one requested item is blocked for this identity with reason `NO_ACCOUNT_ON_SOURCE` (machine identities only). An access request for this identity and these items cannot be submitted.  | [optional] [default to False]
**type** | **DtoType** |  | [optional] 
**id** | **str** | The identity id for the requested-for identity. * `IDENTITY`: the human identity id. * `MACHINE_IDENTITY`: the machine identity id (not the correlated human identity).  | [optional] 
**name** | **str** | The name of the identity | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.identity_account_selections import IdentityAccountSelections

identity_account_selections = IdentityAccountSelections(
requested_items=[
                    sailpoint.access_requests.models.requested_item_account_selections.RequestedItemAccountSelections(
                        description = 'An access profile for the admins', 
                        accounts_selection_blocked_for_item = False, 
                        accounts_selection_blocked_reason = 'ACCESS_PROFILE_ALREADY_ASSIGNED_TO_AN_ACCOUNT', 
                        type = 'ACCESS_PROFILE', 
                        id = '720fd239701344aea76c93ba91376aec', 
                        name = 'Test Access Profile', 
                        sources = [
                            sailpoint.access_requests.models.source_account_selections.SourceAccountSelections(
                                type = 'IDENTITY', 
                                id = '3ac3c43785a845fa9820b0c1ac767cd5', 
                                name = 'Test Source_Name', 
                                accounts = [
                                    sailpoint.access_requests.models.account_info_ref.AccountInfoRef(
                                        uuid = '{fab7119e-004f-4822-9c33-b8d570d6c6a6}', 
                                        native_identity = 'CN=Glen 067da3248e914,OU=YOUROU,OU=org-data-service,DC=YOURDC,DC=local', 
                                        id = 'f19d168c27374fd1aff3b483573f997f', 
                                        name = 'UserAccount.761a2248b', )
                                    ], )
                            ], )
                    ],
accounts_selection_required_for_user=False,
access_request_blocked=False,
type='IDENTITY',
id='70016590f2df4b879bdb1313a9e4e19e',
name='User name'
)

```
[[Back to top]](#) 

