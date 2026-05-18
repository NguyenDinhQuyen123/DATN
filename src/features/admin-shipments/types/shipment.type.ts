

export interface ShipmentStatusConfig {
label: string;

color: string;

bg: string;

text: string;
}

export interface Shipper {
id: string;

name: string;

phone: string;

rating: number;

deliveries: number;
}

export interface Shipment {
id: string;

customer: string;

shipper: Shipper;

region: string;

type: string;

status: string;

priority: string;

createdAt: string;

weight: string;

fee: number;

sender: string;

senderAddr: string;

receiverAddr: string;

notes: string;
}