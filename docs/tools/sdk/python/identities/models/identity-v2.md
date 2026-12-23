# IdentityV2

# IdentityV2

Identity record returned by the search-backed identities v2 API.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | System-generated unique ID of the identity. | [optional] 
**name** | **str** | Display name of the identity. | [optional] 
**alias** | **str** | Alternate unique identifier of the identity. Equivalent to the account name on the authoritative source. | [optional] 
**type** | **str** | The identity type. | [optional] 
**email_address** | **str** | Email address of the identity. | [optional] 
**identity_status** | **str** | The identity's status in the system. | [optional] 
**processing_state** | **str** | The processing state of the identity. | [optional] 
**protected** | **bool** | Whether the identity is protected from accidental deletion or modification. | [optional] [default to False]
**correlated** | **bool** | Whether the identity is correlated to an authoritative account. | [optional] [default to False]
**inactive** | **bool** | Whether the identity is inactive. | [optional] [default to False]
**is_manager** | **bool** | Whether this identity is a manager of another identity. | [optional] [default to False]
**locked** | **bool** | Whether the identity is locked. | [optional] [default to False]
**disabled** | **bool** | Whether the identity is disabled. | [optional] [default to False]
**manager** | [**IdentityV2Manager**](identity-v2-manager) |  | [optional] 
**lifecycle_state** | [**LifecycleStateDto**](lifecycle-state-dto) | Lifecycle state name and whether that state was set manually. | [optional] 
**created** | **datetime** | Creation date of the identity. | [optional] 
**modified** | **datetime** | Last modification date of the identity. | [optional] 
**synced** | **datetime** | Last time the identity was synchronized to search. | [optional] 
**last_refresh** | **datetime** | The last time the identity was refreshed by the system. | [optional] 
**privilege_level** | [**IdentityV2PrivilegeLevel**](identity-v2-privilege-level) |  | [optional] 
**first_name** | **str** | First name of the identity. | [optional] 
**last_name** | **str** | Last name of the identity. | [optional] 
**display_name** | **str** | Display name of the identity. | [optional] 
**email** | **str** | Primary email address of the identity. | [optional] 
**phone** | **str** | Phone number of the identity. | [optional] 
**status** | **str** | Status of the identity in SailPoint. | [optional] 
**employee_number** | **str** | Employee number of the identity. | [optional] 
**access_count** | **int** | Number of access items assigned to the identity. | [optional] 
**entitlement_count** | **int** | Number of entitlements assigned to the identity. | [optional] 
**tags_count** | **int** | Number of tags on the identity. | [optional] 
**role_count** | **int** | Number of roles assigned to the identity. | [optional] 
**account_count** | **int** | Number of accounts of the identity. | [optional] 
**access_profile_count** | **int** | Number of access profiles assigned to the identity. | [optional] 
**identity_profile** | [**IdentityV2IdentityProfile**](identity-v2-identity-profile) |  | [optional] 
**source** | [**IdentityV2Source**](identity-v2-source) |  | [optional] 
**owns** | **map[string]object** | Objects that the identity owns, grouped by object type (for example sources, entitlements, accessProfiles, roles, apps, governanceGroups). Each group is a list of references. | [optional] 
**attributes** | **map[string]object** | Map of the identity attributes of the identity. | [optional] 
**tags** | **[]str** | Tags on the identity. | [optional] 
**pod** | **str** | Name of the pod of the tenant. | [optional] 
**org** | **str** | Name of the tenant. | [optional] 
**visible_segments** | **[]str** | IDs of the segments that the identity is in. | [optional] 
**access** | **[]Dict[str, object]** | Access items (roles, access profiles, entitlements) assigned to the identity. | [optional] 
**accounts** | **[]Dict[str, object]** | Accounts of the identity. | [optional] 
**apps** | **[]Dict[str, object]** | Applications that the identity has access to. | [optional] 
\}

## Example

```python
from sailpoint.identities.models.identity_v2 import IdentityV2

identity_v2 = IdentityV2(
id='01f04e428c484542a241dc89c303b178',
name='John Mathews',
alias='john.mathews',
type='HUMAN',
email_address='john.mathews@example.com',
identity_status='ACTIVE',
processing_state='OK',
protected=False,
correlated=True,
inactive=False,
is_manager=True,
locked=False,
disabled=False,
manager=sailpoint.identities.models.identity_v2_manager.IdentityV2_manager(
                    id = '2c4180a46faadee4016fb4e018c20626', 
                    name = 'Robert Robinson', 
                    type = 'IDENTITY', ),
lifecycle_state=sailpoint.identities.models.lifecycle_state_dto.Lifecycle State Dto(
                    state_name = 'active', 
                    manually_updated = True, ),
created='2023-01-03T21:16:22.432Z',
modified='2023-01-03T21:16:22.432Z',
synced='2023-01-03T21:16:22.432Z',
last_refresh='2020-11-22T15:42:31.123Z',
privilege_level=sailpoint.identities.models.identity_v2_privilege_level.IdentityV2PrivilegeLevel(
                    effective = 'HIGH', ),
first_name='John',
last_name='Mathews',
display_name='John Mathews',
email='john.mathews@example.com',
phone='+1 440-527-3672',
status='UNREGISTERED',
employee_number='1a2a3d4e',
access_count=5,
entitlement_count=10,
tags_count=1,
role_count=1,
account_count=3,
access_profile_count=1,
identity_profile=sailpoint.identities.models.identity_v2_identity_profile.IdentityV2_identityProfile(
                    id = '3bc8ad26b8664945866b31339d1ff7d2', 
                    name = 'HR Employees', ),
source=sailpoint.identities.models.identity_v2_source.IdentityV2_source(
                    id = '2c91808b6e9e6fb8016eec1a2b6f7b5f', 
                    name = 'ODS-HR-Employees', ),
owns={"sources":[{"id":"2c91808b6e9e6fb8016eec1a2b6f7b5f","name":"ODS-HR-Employees"}]},
attributes={"uid":"john.mathews","firstname":"John","lastname":"Mathews","email":"john.mathews@example.com","cloudStatus":"UNREGISTERED","identityState":"ACTIVE"},
tags=["TAG_1"],
pod='stg01-useast1',
org='acme',
visible_segments=["All Employees"],
access=[{"id":"2c918087682f9a86016839c050861ab1","name":"CN=Information Access,OU=test,OU=test-service,DC=TestAD,DC=local","type":"ENTITLEMENT"}],
accounts=[{"id":"2c91808b6e9e6fb8016eec1a2b6f7b5f","name":"john.mathews","source":{"id":"2c91808b6e9e6fb8016eec1a2b6f7b5f","name":"ODS-HR-Employees"}}],
apps=[{"id":"2c91808b6e9e6fb8016eec1a2b6f7b5f","name":"Workday"}]
)

```
[[Back to top]](#) 

