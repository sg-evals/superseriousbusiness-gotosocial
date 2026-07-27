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

import { RelayActor } from "../../../types/relay";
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
		})
	}),
});

/**
 * Get all relay actors.
 */
const useRelayActorsQuery = extended.useRelayActorsQuery;

export {
	useRelayActorsQuery,
};
