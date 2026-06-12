# @n8n-dev/n8n-nodes-jumpseller

![jumpseller Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-jumpseller.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-jumpseller)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing jumpseller API integrations by hand.**

Every time you connect n8n to jumpseller, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to jumpseller took 5 minutes, not half a day?**

This node gives you **28+ resources** out of the box: **Categories**, **Checkout Custom Fields**, **Countries**, **Regions**, **Custom Fields**, and 23 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-jumpseller
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-jumpseller`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **jumpseller API** → paste your API key
3. Drag the **jumpseller** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Categories</b> (6 operations)</summary>

- Get Retrieve all Categories
- Post Create a new Category
- Get Count all Categories
- Delete an existing Category
- Get Retrieve a single Category
- Put Modify an existing Category

</details>

<details>
<summary><b>Checkout Custom Fields</b> (5 operations)</summary>

- Get Retrieve all Checkout Custom Fields
- Post Create a new CheckoutCustomField
- Delete an existing CheckoutCustomField
- Get Retrieve a single CheckoutCustomField
- Put Update a CheckoutCustomField

</details>

<details>
<summary><b>Countries</b> (4 operations)</summary>

- Get Retrieve all Countries
- Get Retrieve a single Country information
- Get Retrieve all Regions from a single Country
- Get Retrieve a single Region information object

</details>

<details>
<summary><b>Regions</b> (2 operations)</summary>

- Get Retrieve all Regions from a single Country
- Get Retrieve a single Region information object

</details>

<details>
<summary><b>Custom Fields</b> (6 operations)</summary>

- Get Retrieve all Store s Custom Fields
- Post Create a new Custom Field
- Delete an existing CustomField
- Get Retrieve a single CustomField
- Put Update a CustomField
- Delete an existing CustomFieldSelectOption

</details>

<details>
<summary><b>Custom Field Select Options</b> (4 operations)</summary>

- Get Retrieve all Store s Custom Fields
- Post Create a new Custom Field Select Option
- Get Retrieve a single SelectOption from a CustomField
- Put Update a SelectOption from a CustomField

</details>

<details>
<summary><b>Customer Categories</b> (8 operations)</summary>

- Get Retrieve all Customer Categories
- Post Create a new CustomerCategory
- Delete an existing CustomerCategory
- Get Retrieve a single CustomerCategory
- Put Update a CustomerCategory
- Delete Customers from an existing CustomerCategory
- Get Retrieves the customers in a CustomerCategory
- Post Adds Customers to a CustomerCategory

</details>

<details>
<summary><b>Customers</b> (7 operations)</summary>

- Get Retrieve all Customers
- Post Create a new Customer
- Get Count all Customers
- Get Retrieve a single Customer by email
- Delete an existing Customer
- Get Retrieve a single Customer by ID
- Put Update a new Customer

</details>

<details>
<summary><b>Customer Additional Fields</b> (4 operations)</summary>

- Get Retrieves the Customer Additional Field of a Customer
- Post Adds Customer Additional Fields to a Customer
- Delete a Customer Additional Field
- Put Update a Customer Additional Field

</details>

<details>
<summary><b>Fulfillments</b> (4 operations)</summary>

- Get Retrieve all Fulfillments
- Get Count all Fulfillments
- Get Retrieve a single Fulfillment
- Get Retrieve the Fulfillments associated with the Order

</details>

<details>
<summary><b>Hooks</b> (5 operations)</summary>

- Get Retrieve all Hooks
- Post Create a new Hook
- Delete an existing Hook
- Get Retrieve a single Hook
- Put Update a Hook

</details>

<details>
<summary><b>Apps</b> (4 operations)</summary>

- Get Retrieve all the Store s JSApps
- Post Create a Store JSApp
- Delete an existing JSApp
- Get Retrieve a JSApp

</details>

<details>
<summary><b>Orders</b> (9 operations)</summary>

- Get Retrieve all Orders
- Post Create a new Order
- Get Retrieve orders filtered by Order ID
- Get Count all Orders
- Get Retrieve orders filtered by status
- Get Retrieve a single Order
- Put Modify an existing Order
- Get Retrieve all Order History
- Post Create a new Order History Entry

</details>

<details>
<summary><b>Pages</b> (6 operations)</summary>

- Get Retrieve all Pages
- Post Create a new Page
- Get Count all Pages
- Delete an existing Page
- Get Retrieve a single Page by ID
- Put Update a Page

</details>

<details>
<summary><b>Partners</b> (3 operations)</summary>

- Get Retrieve statistics
- Get Retrive store creation status
- Post Create a Partnered Store

</details>

<details>
<summary><b>Payment Methods</b> (2 operations)</summary>

- Get Retrieve all Store s Payment Methods
- Get Retrieve a single Payment Method

</details>

<details>
<summary><b>Products</b> (12 operations)</summary>

- Get Retrieve all Products
- Post Create a new Product
- Get Retrieves Products after the given ID
- Get Retrieve Products filtered by category
- Get Count Products filtered by category
- Get Count all Products
- Get Retrieve a Product List from a query
- Get Retrieve Products filtered by status
- Get Count Products filtered by status
- Delete an existing Product
- Get Retrieve a single Product
- Put Modify an existing Product

</details>

<details>
<summary><b>Product Attachments</b> (5 operations)</summary>

- Get Retrieve all Product Attachments
- Post Create a new Product Attachment
- Get Count all Product Attachments
- Delete a Product Attachment
- Get Retrieve a single Product Attachment

</details>

<details>
<summary><b>Product Digital Products</b> (5 operations)</summary>

- Get Retrieve all Product DigitalProducts
- Post Create a new Product DigitalProduct
- Get Count all Product DigitalProducts
- Delete a Product DigitalProduct
- Get Retrieve a single Product DigitalProduct

</details>

<details>
<summary><b>Product Custom Fields</b> (5 operations)</summary>

- Get Retrieve all Product Custom Fields
- Post Add an existing Custom Field to a Product
- Get Count all Product Custom Fields
- Delete value of Product Custom Field
- Put Update value of Product Custom Field

</details>

<details>
<summary><b>Product Images</b> (5 operations)</summary>

- Get Retrieve all Product Images
- Post Create a new Product Image
- Get Count all Product Images
- Delete a Product Image
- Get Retrieve a single Product Image

</details>

<details>
<summary><b>Product Options</b> (6 operations)</summary>

- Get Retrieve all Product Options
- Post Create a new Product Option
- Get Count all Product Options
- Delete a Product Option
- Get Retrieve a single Product Option
- Put Modify an existing Product Option

</details>

<details>
<summary><b>Product Option Values</b> (6 operations)</summary>

- Get Retrieve all Product Option Values
- Post Create a new Product Option Value
- Get Count all Product Option Values
- Delete a Product Option Value
- Get Retrieve a single Product Option Value
- Put Modify an existing Product Option Value

</details>

<details>
<summary><b>Product Variants</b> (5 operations)</summary>

- Get Retrieve all Product Variants
- Post Create a new Product Variant
- Get Count all Product Variants
- Get Retrieve a single Product Variant
- Put Modify an existing Product Variant

</details>

<details>
<summary><b>Promotions</b> (5 operations)</summary>

- Get Retrieve all Promotions
- Post Create a new Promotion
- Delete an existing Promotion
- Get Retrieve a single Promotion
- Put Update a Promotion

</details>

<details>
<summary><b>Shipping Methods</b> (5 operations)</summary>

- Get Retrieve all Store s Shipping Methods
- Post Creates a Shipping Method
- Delete an existing Shipping Method
- Get Retrieve a single Shipping Method
- Put Update a Shipping Method

</details>

<details>
<summary><b>Stores</b> (2 operations)</summary>

- Get Retrieve Store Information
- Get Retrieve Store Languages

</details>

<details>
<summary><b>Taxes</b> (3 operations)</summary>

- Get Retrieve all Taxes
- Post Create a new Tax
- Get Retrieve a single Tax information

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from jumpseller docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official jumpseller OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **jumpseller** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the jumpseller API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
