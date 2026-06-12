import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { categoriesDescription } from './resources/categories';
import { checkoutCustomFieldsDescription } from './resources/checkout-custom-fields';
import { countriesDescription } from './resources/countries';
import { regionsDescription } from './resources/regions';
import { customFieldsDescription } from './resources/custom-fields';
import { customFieldSelectOptionsDescription } from './resources/custom-field-select-options';
import { customerCategoriesDescription } from './resources/customer-categories';
import { customersDescription } from './resources/customers';
import { customerAdditionalFieldsDescription } from './resources/customer-additional-fields';
import { fulfillmentsDescription } from './resources/fulfillments';
import { hooksDescription } from './resources/hooks';
import { appsDescription } from './resources/apps';
import { ordersDescription } from './resources/orders';
import { pagesDescription } from './resources/pages';
import { partnersDescription } from './resources/partners';
import { paymentMethodsDescription } from './resources/payment-methods';
import { productsDescription } from './resources/products';
import { productAttachmentsDescription } from './resources/product-attachments';
import { productDigitalProductsDescription } from './resources/product-digital-products';
import { productCustomFieldsDescription } from './resources/product-custom-fields';
import { productImagesDescription } from './resources/product-images';
import { productOptionsDescription } from './resources/product-options';
import { productOptionValuesDescription } from './resources/product-option-values';
import { productVariantsDescription } from './resources/product-variants';
import { promotionsDescription } from './resources/promotions';
import { shippingMethodsDescription } from './resources/shipping-methods';
import { storesDescription } from './resources/stores';
import { taxesDescription } from './resources/taxes';

export class Jumpseller implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Jumpseller',
                name: 'N8nDevJumpseller',
                icon: { light: 'file:./jumpseller.png', dark: 'file:./jumpseller.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Endpoint Structure',
                defaults: { name: 'Jumpseller' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevJumpsellerApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Categories",
					"value": "Categories",
					"description": ""
				},
				{
					"name": "Checkout Custom Fields",
					"value": "Checkout Custom Fields",
					"description": ""
				},
				{
					"name": "Countries",
					"value": "Countries",
					"description": ""
				},
				{
					"name": "Regions",
					"value": "Regions",
					"description": ""
				},
				{
					"name": "Custom Fields",
					"value": "Custom Fields",
					"description": ""
				},
				{
					"name": "Custom Field Select Options",
					"value": "Custom Field Select Options",
					"description": ""
				},
				{
					"name": "Customer Categories",
					"value": "Customer Categories",
					"description": ""
				},
				{
					"name": "Customers",
					"value": "Customers",
					"description": ""
				},
				{
					"name": "Customer Additional Fields",
					"value": "Customer Additional Fields",
					"description": ""
				},
				{
					"name": "Fulfillments",
					"value": "Fulfillments",
					"description": ""
				},
				{
					"name": "Hooks",
					"value": "Hooks",
					"description": ""
				},
				{
					"name": "Apps",
					"value": "Apps",
					"description": ""
				},
				{
					"name": "Orders",
					"value": "Orders",
					"description": ""
				},
				{
					"name": "Pages",
					"value": "Pages",
					"description": ""
				},
				{
					"name": "Partners",
					"value": "Partners",
					"description": ""
				},
				{
					"name": "Payment Methods",
					"value": "Payment Methods",
					"description": ""
				},
				{
					"name": "Products",
					"value": "Products",
					"description": ""
				},
				{
					"name": "Product Attachments",
					"value": "Product Attachments",
					"description": ""
				},
				{
					"name": "Product Digital Products",
					"value": "Product Digital Products",
					"description": ""
				},
				{
					"name": "Product Custom Fields",
					"value": "Product Custom Fields",
					"description": ""
				},
				{
					"name": "Product Images",
					"value": "Product Images",
					"description": ""
				},
				{
					"name": "Product Options",
					"value": "Product Options",
					"description": ""
				},
				{
					"name": "Product Option Values",
					"value": "Product Option Values",
					"description": ""
				},
				{
					"name": "Product Variants",
					"value": "Product Variants",
					"description": ""
				},
				{
					"name": "Promotions",
					"value": "Promotions",
					"description": ""
				},
				{
					"name": "Shipping Methods",
					"value": "Shipping Methods",
					"description": ""
				},
				{
					"name": "Stores",
					"value": "Stores",
					"description": ""
				},
				{
					"name": "Taxes",
					"value": "Taxes",
					"description": ""
				}
			],
			"default": ""
		},
		...categoriesDescription,
		...checkoutCustomFieldsDescription,
		...countriesDescription,
		...regionsDescription,
		...customFieldsDescription,
		...customFieldSelectOptionsDescription,
		...customerCategoriesDescription,
		...customersDescription,
		...customerAdditionalFieldsDescription,
		...fulfillmentsDescription,
		...hooksDescription,
		...appsDescription,
		...ordersDescription,
		...pagesDescription,
		...partnersDescription,
		...paymentMethodsDescription,
		...productsDescription,
		...productAttachmentsDescription,
		...productDigitalProductsDescription,
		...productCustomFieldsDescription,
		...productImagesDescription,
		...productOptionsDescription,
		...productOptionValuesDescription,
		...productVariantsDescription,
		...promotionsDescription,
		...shippingMethodsDescription,
		...storesDescription,
		...taxesDescription
                ],
        };
}
