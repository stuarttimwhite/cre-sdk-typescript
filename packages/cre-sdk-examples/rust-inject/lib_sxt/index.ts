import { createExtensionAccessor } from '@chainlink/cre-sdk-javy-plugin/runtime/validate-extension'
import { z } from 'zod'

const numberColumnSchema = z.array(z.number())
const bigintColumnSchema = z.array(z.string().transform((val) => BigInt(val)))
const proofOfSqlResultSchema = z.discriminatedUnion('verificationStatus', [
	z.object({
		verificationStatus: z.literal('Success'),
		result: z.record(
			z.string(),
			z.discriminatedUnion('type', [
				z.object({ type: z.literal('Boolean'), column: z.array(z.boolean()) }),
				z.object({ type: z.literal('TinyInt'), column: numberColumnSchema }),
				z.object({ type: z.literal('SmallInt'), column: numberColumnSchema }),
				z.object({ type: z.literal('Int'), column: numberColumnSchema }),
				z.object({ type: z.literal('BigInt'), column: bigintColumnSchema }),
				z.object({ type: z.literal('Varchar'), column: z.array(z.string()) }),
				z.object({
					type: z.literal('Decimal75'),
					precision: z.number(),
					scale: z.number(),
					column: bigintColumnSchema,
				}),
				z.object({
					type: z.literal('TimestampTZ'),
					timeUnit: z.union([
						z.literal('Second'),
						z.literal('Millisecond'),
						z.literal('Microsecond'),
						z.literal('Nanosecond'),
					]),
					offset: z.number(),
					column: bigintColumnSchema,
				}),
				z.object({
					type: z.literal('VarBinary'),
					column: z.array(
						z.array(
							z
								.number()
								.min(0)
								.max(255)
								.transform((byteArray) => new Uint8Array(byteArray)),
						),
					),
				}),
				z.object({ type: z.literal('Scalar'), column: bigintColumnSchema }),
			]),
		),
	}),
	z.object({ verificationStatus: z.literal('Failure'), error: z.string() }),
])

const proofOfSqlSchema = z.object({
	verify: z
		.function()
		.args(z.string(), z.array(z.string()))
		.returns(z.string().transform((val) => proofOfSqlResultSchema.parse(JSON.parse(val)))),
})

export type ProofOfSql = z.infer<typeof proofOfSqlSchema>

declare global {
	// eslint-disable-next-line no-var
	var proofOfSql: ProofOfSql
}

const obj = (globalThis as Record<string, unknown>)['proofOfSql']
export const proofOfSql = () => proofOfSqlSchema.parse(obj)
