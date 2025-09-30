import React from "react";
import "./tags.css";
import useTagsHooks from "./hooks/useTagsHooks";
import { AddTags } from ".";

const TagsPage = () => {
  const { tags, tagsValues, setTagsValues, handleAddTags, handleDeleteTags } = useTagsHooks();
  return (
    <div className="TagsContainer">
      <div style={{ flex: 1 }}>
        {tags.length > 0 ? (
          <div>
            {tags.map((values) => (
              <div style={{width: '50%', height: 56, gap: 12, display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>{values}</div>
                <div style={{ cursor: 'pointer' }} onClick={() => handleDeleteTags(values)}>X</div>
              </div>
            ))}
          </div>
        ) : (
          <div>data is empty, please add new tags!</div>
        )}
      </div>
      <AddTags
        values={tagsValues}
        onChange={(e) => setTagsValues(e.target.value)}
        onEnterChange={handleAddTags}
        onSubmit={handleAddTags}
      />
    </div>
  );
};

export default TagsPage;
