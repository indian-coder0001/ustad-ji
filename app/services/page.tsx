"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import ServiceCard from "@/components/ServiceCard";
import Modal from "@/components/Modal";
import Button from "@/components/Button";
import Input from "@/components/Input";
import { SERVICES, Service } from "@/types/service";
import api, { getApiErrorMessage } from "@/lib/axios";
import { Search } from "lucide-react";

export default function ServicesPage() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [problem, setProblem] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filtered = SERVICES.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleBook = (service: Service) => {
    if (!isAuthenticated) {
      toast.info("Please login to book a service");
      router.push("/login");
      return;
    }
    setSelectedService(service);
    setProblem("");
  };

  const handleSubmitRequest = async () => {
    if (!selectedService || !user) return;
    if (!problem.trim()) {
      toast.error("Please describe your problem");
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post(`/auth/request-service/${user.id}`, {
        worker_type: selectedService.workerType,
        problem: problem.trim(),
      });
      toast.success("Service request submitted successfully!");
      setSelectedService(null);
      router.push("/dashboard");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Failed to submit request"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Our Services
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Browse our marketplace of skilled professionals and book the right expert
            for your home
          </p>
        </div>

        <div className="relative mx-auto mb-10 max-w-md">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white/80 py-3 pl-12 pr-4 backdrop-blur-sm transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-emerald-200 bg-white/60 py-16 text-center">
            <p className="text-lg font-medium text-gray-700">No services found</p>
            <p className="mt-1 text-sm text-gray-500">Try a different search term</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onBook={handleBook}
                showBookButton
              />
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        title={`Book ${selectedService?.title ?? "Service"}`}
      >
        <p className="mb-4 text-sm text-gray-600">
          Describe the problem or work you need done. Our team will match you with
          the best professional.
        </p>
        <Input
          label="Problem / Description"
          placeholder="e.g. Kitchen tap is leaking..."
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
        />
        <div className="mt-6 flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => setSelectedService(null)}>
            Cancel
          </Button>
          <Button className="flex-1" isLoading={isSubmitting} onClick={handleSubmitRequest}>
            Submit Request
          </Button>
        </div>
      </Modal>
    </div>
  );
}
