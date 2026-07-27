/*
	GoToSocial
	Copyright (C) GoToSocial Authors admin@gotosocial.org
	SPDX-License-Identifier: AGPL-3.0-or-later

	This program is free software: you can redistribute it and/or modify
	it under the terms of the GNU Affero General Public License as published by
	the Free Software Foundation, either version 3 of the License, or
	(at your option) any later version.

	This program is distributed in the hope that it will be useful,
	but WITHOUT ANY WARRANTY; without even the implied warranty of
	MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
	GNU Affero General Public License for more details.

	You should have received a copy of the GNU Affero General Public License
	along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/

import { RelayActor, RelayActorCreateRequest, RelayActorUpdateRequest, RelayMatcherCreateUpdateRequest } from "../../../types/relay";
import { gtsApi } from "../../gts-api";

const extended = gtsApi.injectEndpoints({
	endpoints: (build) => ({
		relayActors: build.query<RelayActor[], void>({
			query: () => ({
				url: `/api/v1/admin/relay_actors`
			}),
			providesTags: (res, _error, _arg) =>
				res
					? [
						...res.map((relayActor) => ({ type: "RelayActor" as const, id: relayActor.id })),
						{ type: "RelayActor", id: "LIST" }
					]
					: [{ type: "RelayActor", id: "LIST" }]
		}),

		relayActor: build.query<RelayActor, string>({
			query: (id) => ({
				url: `/api/v1/admin/relay_actors/${id}`
			}),
			providesTags: (_res, _error, id) => [{ type: "RelayActor", id }]
		}),

		createRelayActor: build.mutation<RelayActor, RelayActorCreateRequest>({
			query: (formData) => {
				return {
					method: "POST",
					url: `/api/v1/admin/relay_actors`,
					asForm: true,
					body: formData,
					discardEmpty: true,
				};
			},
			invalidatesTags: (_res) => [{ type: "RelayActor", id: "LIST" }],
		}),

		updateRelayActor: build.mutation<RelayActor, {id: string} & RelayActorUpdateRequest>({
			query: ({ id, ...formData}) => {
				return {
					method: "PUT",
					url: `/api/v1/admin/relay_actors/${id}`,
					asForm: true,
					body: formData,
					// Don't discardEmpty when updating, as we
					// want to be able to set "false" booleans.
					discardEmpty: false,
				};
			},
			invalidatesTags: (res) =>
				res
					? [
						{ type: "RelayActor", id: "LIST" },
						{ type: "RelayActor", id: res.id },
					]
					: [{ type: "RelayActor", id: "LIST" }]
		}),

		deleteRelayActor: build.mutation<RelayActor, string>({
			query: (id) => ({
				method: "DELETE",
				url: `/api/v1/admin/relay_actors/${id}`
			}),
			invalidatesTags: (_res, _error, id) => [
				{ type: "RelayActor", id: "LIST" },
				{ type: "RelayActor", id }
			]
		}),

		createRelayActorMatcher: build.mutation<RelayActor, {id: string} & RelayMatcherCreateUpdateRequest>({
			query: ({ id, ...formData}) => {
				return {
					method: "POST",
					url: `/api/v1/admin/relay_actors/${id}/matchers`,
					asForm: true,
					body: formData,
					discardEmpty: true,
				};
			},
			invalidatesTags: (res) =>
				res
					? [
						{ type: "RelayActor", id: "LIST" },
						{ type: "RelayActor", id: res.id },
					]
					: [{ type: "RelayActor", id: "LIST" }]
		}),

		deleteRelayActorMatcher: build.mutation<RelayActor, { id: string, matcherID: string }>({
			query: ({ id, matcherID }) => ({
				method: "DELETE",
				url: `/api/v1/admin/relay_actors/${id}/matchers/${matcherID}`
			}),
			invalidatesTags: (res) =>
				res
					? [
						{ type: "RelayActor", id: "LIST" },
						{ type: "RelayActor", id: res.id },
					]
					: [{ type: "RelayActor", id: "LIST" }]
		}),
	}),
});

/**
 * Get all relay actors.
 */
const useRelayActorsQuery = extended.useRelayActorsQuery;

/**
 * 
 */
const useCreateRelayActorMutation = extended.useCreateRelayActorMutation;

export {
	useRelayActorsQuery,
	useCreateRelayActorMutation,
};
