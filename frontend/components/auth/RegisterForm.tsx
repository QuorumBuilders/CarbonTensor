"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconArrowRight } from "@tabler/icons-react";
import { api } from "@/lib/api/endpoints";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, Input } from "@/components/ui/field";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type AccountType = "farmer" | "cooperative";

export function RegisterForm() {
  const router = useRouter();
  const [accountType, setAccountType] = useState<AccountType>("farmer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [farmerPhone, setFarmerPhone] = useState("");
  const [idType, setIdType] = useState<"NIN" | "VOTER_ID">("NIN");
  const [idNumber, setIdNumber] = useState("");
  const [coopAffiliation, setCoopAffiliation] = useState("Kebbi Green Rice Growers Union");
  const [plotArea, setPlotArea] = useState("1.5");
  const [farmerPassword, setFarmerPassword] = useState("");
  const [farmerConfirmPassword, setFarmerConfirmPassword] = useState("");

  const [coopName, setCoopName] = useState("");
  const [regNumber, setRegNumber] = useState("");
  const [clusterLga, setClusterLga] = useState("Argungu / Rima River Basin");
  const [contactEmail, setContactEmail] = useState("");
  const [coopPhone, setCoopPhone] = useState("");
  const [coopPassword, setCoopPassword] = useState("");
  const [coopConfirmPassword, setCoopConfirmPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (accountType === "farmer") {
      if (!firstName.trim() || !lastName.trim() || !farmerPhone.trim()) {
        setError("Enter your legal name and mobile phone number.");
        return;
      }
      if (farmerPassword !== farmerConfirmPassword || !farmerPassword) {
        setError("Passwords must match and cannot be empty.");
        return;
      }
      setLoading(true);
      try {
        await api.auth.registerFarmer({
          account_type: "farmer",
          first_name: firstName,
          last_name: lastName,
          phone_number: farmerPhone,
          identity_information: { id_type: idType, id_number: idNumber || "NIN-00000000" },
          password: farmerPassword,
        });
        router.push("/dashboard");
      } catch {
        setError("Registration could not be completed. Verify inputs and retry.");
      } finally {
        setLoading(false);
      }
    } else {
      if (!coopName.trim() || !contactEmail.trim()) {
        setError("Enter cooperative union name and contact email.");
        return;
      }
      if (coopPassword !== coopConfirmPassword || !coopPassword) {
        setError("Passwords must match and cannot be empty.");
        return;
      }
      setLoading(true);
      try {
        await api.auth.registerCooperative({
          account_type: "cooperative",
          name: coopName,
          registration_number: regNumber,
          contact_email: contactEmail,
          phone: coopPhone,
          address: clusterLga,
          password: coopPassword,
        });
        router.push("/dashboard");
      } catch {
        setError("Cooperative registration could not be completed.");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <Tabs
        value={accountType}
        onValueChange={(val) => {
          setAccountType(val as AccountType);
          setError(null);
        }}
      >
        <TabsList className="grid grid-cols-2 w-full">
          <TabsTrigger value="farmer">Smallholder Farmer</TabsTrigger>
          <TabsTrigger value="cooperative">Cooperative Union</TabsTrigger>
        </TabsList>
      </Tabs>

      {error && (
        <div className="animate-view-enter">
          <FieldError>{error}</FieldError>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div key={accountType} className="animate-view-enter">
          {accountType === "farmer" ? (
            <FieldGroup>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field>
                  <FieldLabel htmlFor="reg-first-name">Legal Name (First)</FieldLabel>
                  <Input
                    id="reg-first-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Usman"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="reg-last-name">Last Name</FieldLabel>
                  <Input
                    id="reg-last-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Bello"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field>
                  <FieldLabel htmlFor="reg-phone">Mobile Phone (+234)</FieldLabel>
                  <Input
                    id="reg-phone"
                    value={farmerPhone}
                    onChange={(e) => setFarmerPhone(e.target.value)}
                    placeholder="+234 803 000 0000"
                    className="font-mono"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="reg-area">Estimated Area (ha)</FieldLabel>
                  <Input
                    id="reg-area"
                    type="number"
                    step="0.1"
                    value={plotArea}
                    onChange={(e) => setPlotArea(e.target.value)}
                    className="font-mono tabular-nums"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field>
                  <FieldLabel htmlFor="reg-id-type">Identity Type</FieldLabel>
                  <select
                    id="reg-id-type"
                    value={idType}
                    onChange={(e) => setIdType(e.target.value as "NIN" | "VOTER_ID")}
                    className="h-9 w-full rounded-control border border-border bg-card px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <option value="NIN">NIN</option>
                    <option value="VOTER_ID">Voter ID</option>
                  </select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="reg-id-number">Identity Number</FieldLabel>
                  <Input
                    id="reg-id-number"
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    placeholder="NIN-1234567890"
                    className="font-mono"
                  />
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="reg-coop-affil">Local Cooperative Union</FieldLabel>
                <Input
                  id="reg-coop-affil"
                  value={coopAffiliation}
                  onChange={(e) => setCoopAffiliation(e.target.value)}
                />
              </Field>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field>
                  <FieldLabel htmlFor="reg-farmer-pw">Password</FieldLabel>
                  <Input
                    id="reg-farmer-pw"
                    type="password"
                    value={farmerPassword}
                    onChange={(e) => setFarmerPassword(e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="reg-farmer-pw2">Confirm Password</FieldLabel>
                  <Input
                    id="reg-farmer-pw2"
                    type="password"
                    value={farmerConfirmPassword}
                    onChange={(e) => setFarmerConfirmPassword(e.target.value)}
                  />
                </Field>
              </div>
            </FieldGroup>
          ) : (
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="reg-coop-name">Cooperative Name</FieldLabel>
                <Input
                  id="reg-coop-name"
                  value={coopName}
                  onChange={(e) => setCoopName(e.target.value)}
                  placeholder="Kebbi Green Rice Growers Union"
                />
              </Field>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field>
                  <FieldLabel htmlFor="reg-coop-num">Ministry / CAC Registration No.</FieldLabel>
                  <Input
                    id="reg-coop-num"
                    value={regNumber}
                    onChange={(e) => setRegNumber(e.target.value)}
                    placeholder="KGG-COOP-2026-049"
                    className="font-mono"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="reg-coop-cluster">River Basin &amp; LGA</FieldLabel>
                  <Input
                    id="reg-coop-cluster"
                    value={clusterLga}
                    onChange={(e) => setClusterLga(e.target.value)}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field>
                  <FieldLabel htmlFor="reg-coop-email">Admin Email</FieldLabel>
                  <Input
                    id="reg-coop-email"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="admin@kebbigreenrice.org"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="reg-coop-phone">Admin Phone</FieldLabel>
                  <Input
                    id="reg-coop-phone"
                    value={coopPhone}
                    onChange={(e) => setCoopPhone(e.target.value)}
                    placeholder="+234 803 123 4567"
                    className="font-mono"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field>
                  <FieldLabel htmlFor="reg-coop-pw">Password</FieldLabel>
                  <Input
                    id="reg-coop-pw"
                    type="password"
                    value={coopPassword}
                    onChange={(e) => setCoopPassword(e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="reg-coop-pw2">Confirm Password</FieldLabel>
                  <Input
                    id="reg-coop-pw2"
                    type="password"
                    value={coopConfirmPassword}
                    onChange={(e) => setCoopConfirmPassword(e.target.value)}
                  />
                </Field>
              </div>
            </FieldGroup>
          )}
        </div>

        <Button type="submit" variant="primary" size="lg" disabled={loading} className="group w-full">
          <span>
            {loading
              ? "Submitting..."
              : accountType === "farmer"
              ? "Submit Farmer Registration"
              : "Submit Cooperative Application"}
          </span>
          <IconArrowRight
            size={15}
            stroke={1.5}
            className="group-hover:translate-x-1 transition-transform duration-fast"
          />
        </Button>

        <div className="pt-2 border-t border-border text-center text-xs text-muted-foreground">
          Already enrolled?{" "}
          <Link href="/auth/login" className="text-brand font-medium hover:underline">
            Sign in to portal
          </Link>
        </div>
      </form>
    </div>
  );
}
