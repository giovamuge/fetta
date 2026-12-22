"use client";

import { Plus, Trash2, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/components/LocaleProvider";
import { parseProportions } from "@/lib/importParsers";
import type { FettaFormValues } from "@/lib/schema";

export function ProportionInput() {
	const {
		register,
		formState: { errors },
	} = useFormContext<FettaFormValues>();

	const { fields, append, remove, replace } = useFieldArray<FettaFormValues>({
		name: "proportions",
	});

	const { dict } = useLocale();
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [importMsg, setImportMsg] = useState<string | null>(null);

	function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = (ev) => {
			const content = ev.target?.result as string;
			const { data, errors: parseErrors } = parseProportions(content);
			if (data.length > 0) replace(data);
			const msgs: string[] = [];
			if (data.length > 0) msgs.push(dict.importSuccess(data.length));
			if (parseErrors.length > 0)
				msgs.push(dict.importErrors(parseErrors.length));
			setImportMsg(msgs.join(" — ") || null);
		};
		reader.readAsText(file);
		e.target.value = "";
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle>{dict.proportionsTitle}</CardTitle>
				<CardDescription>{dict.proportionsDescription}</CardDescription>
				<CardAction>
					<input
						ref={fileInputRef}
						type="file"
						accept=".csv,.txt"
						className="sr-only"
						tabIndex={-1}
						aria-hidden
						onChange={handleImport}
					/>
					<Button
						type="button"
						variant="ghost"
						size="sm"
						className="gap-1.5 text-muted-foreground"
						title={dict.importFileHintProportions}
						onClick={() => fileInputRef.current?.click()}
					>
						<Upload size={14} />
						{dict.importFile}
					</Button>
				</CardAction>
			</CardHeader>
			<CardContent className="space-y-3">
				{importMsg && (
					<p className="text-xs text-muted-foreground">{importMsg}</p>
				)}
				{/* Column headers */}
				<div className="grid grid-cols-[1fr_1fr_auto] gap-2 px-1">
					<span className="text-xs font-medium text-muted-foreground">
						{dict.aliasName}
					</span>
					<span className="text-xs font-medium text-muted-foreground">
						{dict.proportion}
					</span>
					<span className="w-8" />
				</div>

				{fields.map((field, index) => {
					const errs = errors.proportions?.[index];
					return (
						<div
							key={field.id}
							className="grid grid-cols-[1fr_1fr_auto] gap-2 items-start"
						>
							<div>
								<Input
									type="text"
									placeholder={dict.aliasPlaceholder(
										index + 1
									)}
									aria-label={dict.aliasName}
									{...register(`proportions.${index}.alias`)}
									aria-invalid={!!errs?.alias}
								/>
								{errs?.alias && (
									<p className="text-xs text-destructive mt-1">
										{errs.alias.message}
									</p>
								)}
							</div>
							<div>
								<Input
									type="number"
									step="0.1"
									min="0.001"
									placeholder={dict.proportionPlaceholder}
									aria-label={dict.proportion}
									{...register(`proportions.${index}.weight`)}
									aria-invalid={!!errs?.weight}
								/>
								{errs?.weight && (
									<p className="text-xs text-destructive mt-1">
										{errs.weight.message}
									</p>
								)}
							</div>
							<Button
								type="button"
								variant="ghost"
								size="icon"
								className="text-muted-foreground hover:text-destructive"
								onClick={() => remove(index)}
								disabled={fields.length === 1}
								aria-label={dict.removeProportionAriaLabel}
							>
								<Trash2 />
							</Button>
						</div>
					);
				})}

				<Button
					type="button"
					variant="outline"
					size="sm"
					className="w-full"
					onClick={() => append({ alias: "", weight: NaN })}
				>
					<Plus />
					{dict.addParticipant}
				</Button>
			</CardContent>
		</Card>
	);
}
