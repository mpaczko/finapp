import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { afterEach, expect, it, vi } from "vitest";

import App from "../../App";
import { AuthContext } from "../../components/AuthProvider/AuthContext";
import { budgetQueryKey } from "../../features/budgets/queries";
import { createAuthUser } from "../../test/factories";
import { server } from "../../test/mocks/server";
import { renderWithProviders } from "../../test/render";

afterEach(() => {
  window.history.replaceState(null, "", "/");
});

it("uses the period chosen in one navigation control in both summaries", async () => {
  const user = userEvent.setup();
  server.use(
    http.get("*/api/expenses/yearly", () =>
      HttpResponse.json({ items: [], nextCursor: null }),
    ),
  );
  const { queryClient } = renderWithProviders(
    <AuthContext.Provider
      value={{
        user: createAuthUser(),
        logout: vi.fn().mockResolvedValue(undefined),
      }}
    >
      <App />
    </AuthContext.Provider>,
    {
      preloadedState: {
        config: { selectedMonth: "2026-10", selectedCategory: "" },
      },
    },
  );

  const navigation = within(screen.getByRole("navigation"));
  const periodButton = navigation.getByRole("button", {
    name: /wybierz miesiąc i rok budżetu/i,
  });
  expect(periodButton).toHaveTextContent("Październik 2026");
  expect(navigation.queryByRole("combobox")).toBeNull();

  await user.click(periodButton);
  const picker = within(screen.getByRole("dialog", { name: "Okres budżetu" }));
  await user.selectOptions(
    picker.getByRole("combobox", { name: "Rok" }),
    "2025",
  );
  expect(periodButton).toHaveTextContent("Październik 2025");
  expect(picker.getByRole("button", { name: "Październik" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await user.click(picker.getByRole("button", { name: "Kwiecień" }));
  expect(periodButton).toHaveTextContent("Kwiecień 2025");
  expect(screen.queryByRole("dialog", { name: "Okres budżetu" })).toBeNull();
  await waitFor(() =>
    expect(queryClient.getQueryState(budgetQueryKey("2025-04"))?.status).toBe(
      "success",
    ),
  );

  await user.click(
    screen.getByRole("switch", { name: /na podsumowanie roczne/i }),
  );
  expect(
    await screen.findByRole("heading", {
      name: "Roczne podsumowanie finansów za 2025",
    }),
  ).toBeInTheDocument();

  await user.click(periodButton);
  await user.selectOptions(
    screen.getByRole("combobox", { name: "Rok" }),
    "2024",
  );
  await user.keyboard("{Escape}");
  expect(periodButton).toHaveTextContent("Kwiecień 2024");
  expect(
    screen.getByRole("heading", {
      name: "Roczne podsumowanie finansów za 2024",
    }),
  ).toBeInTheDocument();
});
