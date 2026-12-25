import { MDBDataTableV5 } from "mdbreact";
// import Result from '../components/result';

import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/AuthContext";
import { useRouter } from "next/router";

const Table = ({ data, columns }) => {
  const router = useRouter();
  const { setMarket } = useContext(UserContext);
  const datatable = {
    columns,
    rows: (data || []).map((row) => ({
      ...row,
      ...(Array.isArray(row.product) ? {
        product: row.product.join(", "),
        clickEvent: () => { setMarket(row.product); router.push("/dynamicPage3"); },
      } : {}),
    })),
  };

  return (
    <>
      {datatable.rows.length !== 0 ? (
        <div className="p-8">
          <MDBDataTableV5
            hover
            entriesOptions={[5, 20, 25]}
            entries={5}
            pagesAmount={4}
            data={datatable}
            // checkbox
            headCheckboxID="id6"
            bodyCheckboxID="checkboxes6"
            // multipleCheckboxes
            responsive
            searchTop
            searchBottom={false}
          />
        </div>
      ) : null}
    </>
  );
};

export default Table;
