# CampaignFilterDetails

# CampaignFilterDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | The unique ID of the campaign filter | 
**Name** | Pointer to **string** | Campaign filter name. Required when you create or update a filter. Legacy filters that have not been migrated yet (see `migrationStatus`) can be returned without a name. | [optional] 
**Description** | Pointer to **string** | Campaign filter description. | [optional] 
**Owner** | **NullableString** | Owner of the filter. This field automatically populates at creation time with the current user. | 
**Mode** | Pointer to **string** | Mode/type of filter, either the INCLUSION or EXCLUSION type. The INCLUSION type includes the data in generated campaigns  as per specified in the criteria, whereas the EXCLUSION type excludes the data in generated campaigns as per specified in criteria. Required when you create or update a filter. Legacy filters that have not been migrated yet (see `migrationStatus`) can be returned without a mode. | [optional] 
**MigrationStatus** | Pointer to **string** | Migration status of a legacy campaign filter. Only returned for legacy filters that have not been migrated to the new certification service yet. Possible values are MIGRATION_FAILED, MIGRATED and TO_BE_MIGRATED. Read-only. | [optional] [readonly] 
**CriteriaList** | Pointer to [**[]CampaignFilterDetailsCriteriaListInner**](campaign-filter-details-criteria-list-inner) | List of criteria. | [optional] 
**IsSystemFilter** | **bool** | If true, the filter is created by the system. If false, the filter is created by a user. | [default to false]

## Methods

### NewCampaignFilterDetails

`func NewCampaignFilterDetails(id string, owner NullableString, isSystemFilter bool, ) *CampaignFilterDetails`

NewCampaignFilterDetails instantiates a new CampaignFilterDetails object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewCampaignFilterDetailsWithDefaults

`func NewCampaignFilterDetailsWithDefaults() *CampaignFilterDetails`

NewCampaignFilterDetailsWithDefaults instantiates a new CampaignFilterDetails object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *CampaignFilterDetails) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *CampaignFilterDetails) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *CampaignFilterDetails) SetId(v string)`

SetId sets Id field to given value.


### GetName

`func (o *CampaignFilterDetails) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *CampaignFilterDetails) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *CampaignFilterDetails) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *CampaignFilterDetails) HasName() bool`

HasName returns a boolean if a field has been set.

### GetDescription

`func (o *CampaignFilterDetails) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *CampaignFilterDetails) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *CampaignFilterDetails) SetDescription(v string)`

SetDescription sets Description field to given value.

### HasDescription

`func (o *CampaignFilterDetails) HasDescription() bool`

HasDescription returns a boolean if a field has been set.

### GetOwner

`func (o *CampaignFilterDetails) GetOwner() string`

GetOwner returns the Owner field if non-nil, zero value otherwise.

### GetOwnerOk

`func (o *CampaignFilterDetails) GetOwnerOk() (*string, bool)`

GetOwnerOk returns a tuple with the Owner field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwner

`func (o *CampaignFilterDetails) SetOwner(v string)`

SetOwner sets Owner field to given value.


### SetOwnerNil

`func (o *CampaignFilterDetails) SetOwnerNil(b bool)`

 SetOwnerNil sets the value for Owner to be an explicit nil

### UnsetOwner
`func (o *CampaignFilterDetails) UnsetOwner()`

UnsetOwner ensures that no value is present for Owner, not even an explicit nil
### GetMode

`func (o *CampaignFilterDetails) GetMode() string`

GetMode returns the Mode field if non-nil, zero value otherwise.

### GetModeOk

`func (o *CampaignFilterDetails) GetModeOk() (*string, bool)`

GetModeOk returns a tuple with the Mode field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMode

`func (o *CampaignFilterDetails) SetMode(v string)`

SetMode sets Mode field to given value.

### HasMode

`func (o *CampaignFilterDetails) HasMode() bool`

HasMode returns a boolean if a field has been set.

### GetMigrationStatus

`func (o *CampaignFilterDetails) GetMigrationStatus() string`

GetMigrationStatus returns the MigrationStatus field if non-nil, zero value otherwise.

### GetMigrationStatusOk

`func (o *CampaignFilterDetails) GetMigrationStatusOk() (*string, bool)`

GetMigrationStatusOk returns a tuple with the MigrationStatus field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMigrationStatus

`func (o *CampaignFilterDetails) SetMigrationStatus(v string)`

SetMigrationStatus sets MigrationStatus field to given value.

### HasMigrationStatus

`func (o *CampaignFilterDetails) HasMigrationStatus() bool`

HasMigrationStatus returns a boolean if a field has been set.

### GetCriteriaList

`func (o *CampaignFilterDetails) GetCriteriaList() []CampaignFilterDetailsCriteriaListInner`

GetCriteriaList returns the CriteriaList field if non-nil, zero value otherwise.

### GetCriteriaListOk

`func (o *CampaignFilterDetails) GetCriteriaListOk() (*[]CampaignFilterDetailsCriteriaListInner, bool)`

GetCriteriaListOk returns a tuple with the CriteriaList field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCriteriaList

`func (o *CampaignFilterDetails) SetCriteriaList(v []CampaignFilterDetailsCriteriaListInner)`

SetCriteriaList sets CriteriaList field to given value.

### HasCriteriaList

`func (o *CampaignFilterDetails) HasCriteriaList() bool`

HasCriteriaList returns a boolean if a field has been set.

### GetIsSystemFilter

`func (o *CampaignFilterDetails) GetIsSystemFilter() bool`

GetIsSystemFilter returns the IsSystemFilter field if non-nil, zero value otherwise.

### GetIsSystemFilterOk

`func (o *CampaignFilterDetails) GetIsSystemFilterOk() (*bool, bool)`

GetIsSystemFilterOk returns a tuple with the IsSystemFilter field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetIsSystemFilter

`func (o *CampaignFilterDetails) SetIsSystemFilter(v bool)`

SetIsSystemFilter sets IsSystemFilter field to given value.



