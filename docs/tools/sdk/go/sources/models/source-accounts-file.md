# SourceAccountsFile

# SourceAccountsFile

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | Pointer to **NullableString** | Name of the uploaded file. | [optional] 
**Key** | Pointer to **NullableString** | Storage key of the uploaded file. | [optional] 
**UploadTime** | Pointer to **NullableTime** | Date-time when the file was uploaded. | [optional] 
**Expiry** | Pointer to **NullableString** | Date-time when the stored file expires. This is null when the file does not expire. The value can have no seconds, for example `2026-08-22T00:00Z`. | [optional] 
**Expired** | Pointer to **bool** | True if the stored file has expired. | [optional] [default to false]
**Bucket** | Pointer to **NullableString** | Storage bucket of the file. This is null when the default bucket is used. | [optional] 

## Methods

### NewSourceAccountsFile

`func NewSourceAccountsFile() *SourceAccountsFile`

NewSourceAccountsFile instantiates a new SourceAccountsFile object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewSourceAccountsFileWithDefaults

`func NewSourceAccountsFileWithDefaults() *SourceAccountsFile`

NewSourceAccountsFileWithDefaults instantiates a new SourceAccountsFile object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetName

`func (o *SourceAccountsFile) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *SourceAccountsFile) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *SourceAccountsFile) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *SourceAccountsFile) HasName() bool`

HasName returns a boolean if a field has been set.

### SetNameNil

`func (o *SourceAccountsFile) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *SourceAccountsFile) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil
### GetKey

`func (o *SourceAccountsFile) GetKey() string`

GetKey returns the Key field if non-nil, zero value otherwise.

### GetKeyOk

`func (o *SourceAccountsFile) GetKeyOk() (*string, bool)`

GetKeyOk returns a tuple with the Key field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetKey

`func (o *SourceAccountsFile) SetKey(v string)`

SetKey sets Key field to given value.

### HasKey

`func (o *SourceAccountsFile) HasKey() bool`

HasKey returns a boolean if a field has been set.

### SetKeyNil

`func (o *SourceAccountsFile) SetKeyNil(b bool)`

 SetKeyNil sets the value for Key to be an explicit nil

### UnsetKey
`func (o *SourceAccountsFile) UnsetKey()`

UnsetKey ensures that no value is present for Key, not even an explicit nil
### GetUploadTime

`func (o *SourceAccountsFile) GetUploadTime() SailPointTime`

GetUploadTime returns the UploadTime field if non-nil, zero value otherwise.

### GetUploadTimeOk

`func (o *SourceAccountsFile) GetUploadTimeOk() (*SailPointTime, bool)`

GetUploadTimeOk returns a tuple with the UploadTime field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUploadTime

`func (o *SourceAccountsFile) SetUploadTime(v SailPointTime)`

SetUploadTime sets UploadTime field to given value.

### HasUploadTime

`func (o *SourceAccountsFile) HasUploadTime() bool`

HasUploadTime returns a boolean if a field has been set.

### SetUploadTimeNil

`func (o *SourceAccountsFile) SetUploadTimeNil(b bool)`

 SetUploadTimeNil sets the value for UploadTime to be an explicit nil

### UnsetUploadTime
`func (o *SourceAccountsFile) UnsetUploadTime()`

UnsetUploadTime ensures that no value is present for UploadTime, not even an explicit nil
### GetExpiry

`func (o *SourceAccountsFile) GetExpiry() string`

GetExpiry returns the Expiry field if non-nil, zero value otherwise.

### GetExpiryOk

`func (o *SourceAccountsFile) GetExpiryOk() (*string, bool)`

GetExpiryOk returns a tuple with the Expiry field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExpiry

`func (o *SourceAccountsFile) SetExpiry(v string)`

SetExpiry sets Expiry field to given value.

### HasExpiry

`func (o *SourceAccountsFile) HasExpiry() bool`

HasExpiry returns a boolean if a field has been set.

### SetExpiryNil

`func (o *SourceAccountsFile) SetExpiryNil(b bool)`

 SetExpiryNil sets the value for Expiry to be an explicit nil

### UnsetExpiry
`func (o *SourceAccountsFile) UnsetExpiry()`

UnsetExpiry ensures that no value is present for Expiry, not even an explicit nil
### GetExpired

`func (o *SourceAccountsFile) GetExpired() bool`

GetExpired returns the Expired field if non-nil, zero value otherwise.

### GetExpiredOk

`func (o *SourceAccountsFile) GetExpiredOk() (*bool, bool)`

GetExpiredOk returns a tuple with the Expired field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetExpired

`func (o *SourceAccountsFile) SetExpired(v bool)`

SetExpired sets Expired field to given value.

### HasExpired

`func (o *SourceAccountsFile) HasExpired() bool`

HasExpired returns a boolean if a field has been set.

### GetBucket

`func (o *SourceAccountsFile) GetBucket() string`

GetBucket returns the Bucket field if non-nil, zero value otherwise.

### GetBucketOk

`func (o *SourceAccountsFile) GetBucketOk() (*string, bool)`

GetBucketOk returns a tuple with the Bucket field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBucket

`func (o *SourceAccountsFile) SetBucket(v string)`

SetBucket sets Bucket field to given value.

### HasBucket

`func (o *SourceAccountsFile) HasBucket() bool`

HasBucket returns a boolean if a field has been set.

### SetBucketNil

`func (o *SourceAccountsFile) SetBucketNil(b bool)`

 SetBucketNil sets the value for Bucket to be an explicit nil

### UnsetBucket
`func (o *SourceAccountsFile) UnsetBucket()`

UnsetBucket ensures that no value is present for Bucket, not even an explicit nil

