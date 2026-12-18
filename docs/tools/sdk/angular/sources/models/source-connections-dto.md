# SourceConnectionsDto

# SourceConnectionsDto

Import this model from the entry point of its package:

```typescript
import { SourceConnectionsDto } from '@sailpoint/angular-sdk/sources';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**identityProfiles** | **(optional)** `Array<IdentityProfilesConnections>` | The IdentityProfile attached to this source | [default to undefined]
**credentialProfiles** | **(optional)** `Array<string>` | Name of the CredentialProfile attached to this source | [default to undefined]
**sourceAttributes** | **(optional)** `Array<string>` | The attributes attached to this source | [default to undefined]
**mappingProfiles** | **(optional)** `Array<string>` | The profiles attached to this source | [default to undefined]
**dependentCustomTransforms** | **(optional)** `Array<TransformRead>` | A list of custom transforms associated with this source. A transform will be considered associated with a source if any attributes of the transform specify the source as the sourceName. | [default to undefined]
**dependentApps** | **(optional)** `Array<DependantAppConnections>` |  | [default to undefined]
**missingDependents** | **(optional)** `Array<DependantConnectionsMissingDto>` | Dependencies that could not be checked, with the reason. This is null when every dependency was checked. | [default to undefined]
**accessProfiles** | **(optional)** `Array<SourceConnectionsDtoAccessProfilesInner>` | Access profiles that use entitlements of this source. | [default to undefined]
**pendingCisTasks** | **(optional)** `Array<string>` | Pending tasks in the identity cube store (CIS) that use this source. This is null when the pending tasks were not checked. | [default to undefined]
**provisioningPolicies** | **(optional)** `Array<SourceConnectionsDtoProvisioningPoliciesInner>` | Provisioning policies of other sources that refer to this source. | [default to undefined]
**activeCertifications** | **(optional)** `Array<string>` | IDs of active certifications that contain items of this source. This is null when the active certifications were not checked; missingDependents then tells why. | [default to undefined]

