
        import React from "react";
import { Card, CardBody, Button, Switch } from "@heroui/react";
        export default function PaymentMethodCard({ brand, last4, exp, isDefault, onSetDefault, onRemove }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-4 flex items-center justify-between gap-4">
    <div>
    <p className="text-[var(--color-text)] font-medium text-sm">{brand} •••• {last4}</p>
    <p className="text-[var(--color-text)]/80 text-xs">Exp {exp}</p>
    </div>
    <div className="flex items-center gap-3">
    <Switch isSelected={isDefault} onValueChange={onSetDefault} size="sm" color="secondary">
    <span className="text-[var(--color-text)] text-xs">Default</span>
    </Switch>
    <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={onRemove}>Remove</Button>
    </div>
    </CardBody>
    </Card>
        );
        }
