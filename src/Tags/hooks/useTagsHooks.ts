import { useState } from "react";

const useTagsHooks = () => {
  const [tags, setTags] = useState<string[]>([]);
  const [tagsValues, setTagsValues] = useState<string>('');

  const handleAddTags = () => {
    const isExist = tags.some((values) => values.toLowerCase() === tagsValues.toLowerCase());
    const isOnlyEmptySpace = tagsValues.trim().length === 0;

    if (isExist) {
      return alert("Data already exist!");
    }

    if (!tagsValues || isOnlyEmptySpace) {
      return alert("Please add new tags!")
    }

    setTags((prev) => ([...prev, tagsValues]));
    setTagsValues('');
  };

  const handleDeleteTags = (values: string) => {
    setTags((prev) => (
      prev.filter((val) => val !== values)
    ))
  };

  return {
    tags,
    tagsValues,
    setTags,
    handleAddTags,
    setTagsValues,
    handleDeleteTags
  }
};

export default useTagsHooks;