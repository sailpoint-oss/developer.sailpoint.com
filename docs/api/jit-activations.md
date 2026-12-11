# JIT Activations

Use this API to start and manage Just-In-Time (JIT) Privileged activation workflows for entitlement connections,
to read effective activation durations, to read and submit activation frictions, and to search activation history.

OAuth scopes: **idn:jit-activation-workflow:*** (activate, extend, deactivate, manage) for workflow APIs.
Cancel uses **idn:jit-activation-workflow:deactivate** or **idn:jit-activation-workflow:manage**.
**idn:jit-activation-history:read** (admin history view) and **idn:jit-activation-history-self:read** (self history view).




```mdx-code-block
import DocCardList from '@theme/DocCardList';
import {useCurrentSidebarCategory} from '@docusaurus/theme-common';

<DocCardList items={useCurrentSidebarCategory().items}/>
```
      