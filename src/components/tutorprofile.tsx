"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { tutorService } from "@/services/tutor.service";

interface TutorProfileProps {
  session: {
    user: {
      id: string;
      name: string;
      email: string;
    };
  };
}

export default function TutorProfile({
  session,
}: TutorProfileProps) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    category: "",
    bio: "",
    qualification: "",
    experience: "",
    hourlyRate: "",
  });

  const loadTutorProfile = async () => {
    try {
      const tutor = await tutorService.getTutorProfile(
        session.user.id
      );

      if (!tutor) return;

      setFormData({
        category: tutor.category?.slug ?? "",
        bio: tutor.bio ?? "",
        qualification: tutor.qualification ?? "",
        experience: tutor.experience?.toString() ?? "",
        hourlyRate: tutor.hourlyRate?.toString() ?? "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadTutorProfile();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      await tutorService.createTutorProfile({
        category: formData.category,
        bio: formData.bio,
        qualification: formData.qualification,
        experience: Number(formData.experience),
        hourlyRate: Number(formData.hourlyRate),
      });

      await loadTutorProfile();

      alert("Tutor profile saved successfully");
    } catch (error) {
      
      alert(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 rounded-xl border bg-white p-6">
      <h2 className="mb-6 text-xl font-semibold">
        Tutor Profile
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        <div>
          <label className="mb-2 block">Category</label>
          <Input
            name="category"
            value={formData.category}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="mb-2 block">Bio</label>
          <Input
            name="bio"
            value={formData.bio}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="mb-2 block">Qualification</label>
          <Input
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="mb-2 block">Experience</label>
          <Input
            type="number"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="mb-2 block">Hourly Rate</label>
          <Input
            type="number"
            name="hourlyRate"
            value={formData.hourlyRate}
            onChange={handleChange}
          />
        </div>

        <div className="md:col-span-2">
          <Button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}